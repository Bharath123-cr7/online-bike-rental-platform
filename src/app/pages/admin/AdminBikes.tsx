import { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";
import { Switch } from "../../components/ui/switch";
import { Plus, Edit, Trash2 } from "lucide-react";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import MockDatabase, { Bike } from "../../utils/mockDatabase";
import { toast } from "sonner";

export function AdminBikes() {
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingBike, setEditingBike] = useState<Bike | null>(null);
  const [formData, setFormData] = useState({
    bike_name: "",
    model: "",
    price_per_day: "",
    image: "",
    description: "",
    category: "",
    availability: true,
  });

  useEffect(() => {
    loadBikes();
  }, []);

  const loadBikes = () => {
    setBikes(MockDatabase.getBikes());
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const resetForm = () => {
    setFormData({
      bike_name: "",
      model: "",
      price_per_day: "",
      image: "",
      description: "",
      category: "",
      availability: true,
    });
    setEditingBike(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingBike) {
      // Update existing bike
      MockDatabase.updateBike(editingBike.bike_id, {
        bike_name: formData.bike_name,
        model: formData.model,
        price_per_day: parseFloat(formData.price_per_day),
        image: formData.image,
        description: formData.description,
        category: formData.category,
        availability: formData.availability,
      });
      toast.success("Bike updated successfully");
    } else {
      // Add new bike
      MockDatabase.addBike({
        bike_name: formData.bike_name,
        model: formData.model,
        price_per_day: parseFloat(formData.price_per_day),
        image: formData.image || "https://images.unsplash.com/photo-1738575258824-a4e030cbd31e",
        description: formData.description,
        category: formData.category,
        availability: formData.availability,
      });
      toast.success("Bike added successfully");
    }

    loadBikes();
    resetForm();
    setIsAddDialogOpen(false);
  };

  const handleEdit = (bike: Bike) => {
    setEditingBike(bike);
    setFormData({
      bike_name: bike.bike_name,
      model: bike.model,
      price_per_day: bike.price_per_day.toString(),
      image: bike.image,
      description: bike.description || "",
      category: bike.category || "",
      availability: bike.availability,
    });
    setIsAddDialogOpen(true);
  };

  const handleDelete = (id: number, name: string) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      MockDatabase.deleteBike(id);
      loadBikes();
      toast.success("Bike deleted successfully");
    }
  };

  const toggleAvailability = (bike: Bike) => {
    MockDatabase.updateBike(bike.bike_id, { availability: !bike.availability });
    loadBikes();
    toast.success(`${bike.bike_name} is now ${!bike.availability ? "available" : "unavailable"}`);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Manage Bikes</h1>
          <p className="text-gray-600">Add, edit, or delete bikes from your inventory</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
          setIsAddDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add New Bike
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingBike ? "Edit Bike" : "Add New Bike"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bike_name">Bike Name *</Label>
                  <Input
                    id="bike_name"
                    name="bike_name"
                    value={formData.bike_name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="model">Model *</Label>
                  <Input
                    id="model"
                    name="model"
                    value={formData.model}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price_per_day">Price per Day ($) *</Label>
                  <Input
                    id="price_per_day"
                    name="price_per_day"
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.price_per_day}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="e.g., Sport, Cruiser"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Image URL</Label>
                <Input
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Brief description of the bike"
                />
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  id="availability"
                  name="availability"
                  checked={formData.availability}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, availability: checked })
                  }
                />
                <Label htmlFor="availability">Available for Rent</Label>
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="flex-1">
                  {editingBike ? "Update Bike" : "Add Bike"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsAddDialogOpen(false);
                    resetForm();
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Image</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Model</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price/Day</TableHead>
                  <TableHead>Availability</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bikes.length > 0 ? (
                  bikes.map((bike) => (
                    <TableRow key={bike.bike_id}>
                      <TableCell>
                        <div className="w-16 h-16 rounded overflow-hidden">
                          <ImageWithFallback
                            src={bike.image}
                            alt={bike.bike_name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold">{bike.bike_name}</TableCell>
                      <TableCell>{bike.model}</TableCell>
                      <TableCell>
                        {bike.category && (
                          <Badge variant="outline">{bike.category}</Badge>
                        )}
                      </TableCell>
                      <TableCell className="font-semibold">${bike.price_per_day}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={bike.availability}
                            onCheckedChange={() => toggleAvailability(bike)}
                          />
                          <Badge variant={bike.availability ? "default" : "secondary"}>
                            {bike.availability ? "Available" : "Booked"}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(bike)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(bike.bike_id, bike.bike_name)}
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      No bikes available. Add your first bike to get started.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
