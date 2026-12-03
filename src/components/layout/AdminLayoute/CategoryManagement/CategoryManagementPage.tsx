// components/layout/AdminLayoute/CategoryManagement/CategoryManagementPage.tsx
import { useState, useEffect, useMemo } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Loader2,
  Image as ImageIcon,
  GripVertical,
} from "lucide-react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import {
  useGetCategoriesQuery,
  useDeleteCategoryMutation,
  useReorderCategoriesMutation,
} from "@/redux/features/category/category.api";
import CategoryFormDialog from "./CategoryFormDialog";

/* ---------------- Sortable Row ---------------- */
function SortableRow({
  cat,
  onEdit,
  onDelete,
  disabled,
}: {
  cat: any;
  onEdit: (c: any) => void;
  onDelete: (id: string) => void;
  disabled?: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: cat._id, disabled });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : "auto",
    background: isDragging ? "rgba(244,63,94,0.05)" : undefined,
  };

  return (
    <TableRow ref={setNodeRef} style={style} className="group">
      {/* Drag Handle */}
      <TableCell className="w-8 pr-0">
        <button
          type="button"
          {...attributes}
          {...listeners}
          disabled={disabled}
          className="cursor-grab active:cursor-grabbing p-1 rounded hover:bg-stone-100 dark:hover:bg-stone-800 touch-none disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Reorder"
        >
          <GripVertical className="w-4 h-4 text-muted-foreground" />
        </button>
      </TableCell>

      <TableCell>
        <div className="w-12 h-12 rounded-md bg-stone-100 dark:bg-stone-900 flex items-center justify-center overflow-hidden">
          {cat.image ? (
            <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
          ) : (
            <ImageIcon className="w-5 h-5 text-muted-foreground/40" />
          )}
        </div>
      </TableCell>

      <TableCell>
        <p className="font-medium text-sm">{cat.name}</p>
      </TableCell>

      <TableCell className="hidden md:table-cell">
        <span className="text-xs text-muted-foreground font-mono">/{cat.slug}</span>
      </TableCell>

      <TableCell className="hidden md:table-cell">
        <span className="text-xs text-muted-foreground line-clamp-1">
          {cat.description || "—"}
        </span>
      </TableCell>

      <TableCell>
        <div className="flex items-center justify-end gap-1">
          <Button variant="ghost" size="icon" onClick={() => onEdit(cat)} className="h-8 w-8">
            <Pencil className="w-4 h-4 text-blue-500" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(cat._id)}
            className="h-8 w-8 text-red-500 hover:text-red-700"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}

/* ---------------- Main Page ---------------- */
export default function CategoryManagementPage() {
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data: categoriesData = [], isLoading, refetch } = useGetCategoriesQuery();
  const [deleteCategory, { isLoading: isDeleting }] = useDeleteCategoryMutation();
  const [reorderCategories, { isLoading: isReordering }] = useReorderCategoriesMutation();

  /* Local ordered copy — instant UI feedback */
  const [items, setItems] = useState<any[]>([]);



 useEffect(() => {
  if (Array.isArray(categoriesData)) {
    setItems(categoriesData);
  }
}, [categoriesData]); // ✅ আর এরর দিবে না

  /* DnD sensors — pointer, touch, keyboard */
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 200, tolerance: 5 },
    }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  /* Search filter — DnD disabled while searching */
  const isSearching = search.trim().length > 0;
  const filtered = useMemo(
    () =>
      items.filter((c) => c.name.toLowerCase().includes(search.toLowerCase())),
    [items, search]
  );

  const handleDragEnd = async (event: DragEndEvent) => {
  const { active, over } = event;
  if (!over || active.id === over.id) return;

  const oldIndex = items.findIndex((c) => c._id === active.id);
  const newIndex = items.findIndex((c) => c._id === over.id);
  const reordered = arrayMove(items, oldIndex, newIndex);
  setItems(reordered);

  try {
    await reorderCategories({ orderedIds: reordered.map((c) => c._id) }).unwrap(); // ✅ unwrap MUST
    toast.success("Order updated");
  } catch {
    toast.error("Failed to save order");
    refetch();
  }
};

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteCategory(deleteId).unwrap();
      toast.success("Category deleted successfully");
      setDeleteId(null);
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to delete category");
    }
  };

  const openCreate = () => {
    setEditingCategory(null);
    setFormOpen(true);
  };

  const openEdit = (cat: any) => {
    setEditingCategory(cat);
    setFormOpen(true);
  };

  return (
    <div className="p-4 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold">Category Management</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Drag the <GripVertical className="inline w-3 h-3" /> handle to reorder · Manage product categories
          </p>
        </div>
        <Button
          onClick={openCreate}
          className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-10"
        />
      </div>

      {isSearching && (
        <p className="text-[11px] text-amber-600 bg-amber-50 border border-amber-200 rounded px-3 py-1.5 inline-block">
          Reordering is disabled while searching. Clear the search to drag.
        </p>
      )}

      {/* Table */}
      <Card className="border-border/40">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-6 h-6 animate-spin text-rose-500" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground text-sm">
              No categories found. Click "Add Category" to create one.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={filtered.map((c) => c._id)}
                  strategy={verticalListSortingStrategy}
                >
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-8" />
                        <TableHead>Image</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="hidden md:table-cell">Slug</TableHead>
                        <TableHead className="hidden md:table-cell">Description</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filtered.map((cat) => (
                        <SortableRow
                          key={cat._id}
                          cat={cat}
                          onEdit={openEdit}
                          onDelete={setDeleteId}
                          disabled={isSearching || isReordering}
                        />
                      ))}
                    </TableBody>
                  </Table>
                </SortableContext>
              </DndContext>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Form Dialog */}
      <CategoryFormDialog
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingCategory(null);
          refetch();
        }}
        category={editingCategory}
      />

      {/* Delete Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this category?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. Products in this category will remain,
              but you may need to reassign them.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-red-500 hover:bg-red-600"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}