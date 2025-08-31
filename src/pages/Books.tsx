import { useGetAllBooksQuery } from "@/redux/api/bookApi";
import { Button } from "@/components/ui/button";
 import { BookOpen } from "lucide-react"

import { Link } from "react-router-dom";
import { useDeleteBookMutation } from "@/redux/api/bookApi";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Loader from "@/components/Loader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Books() {
  const { data: books, isLoading } = useGetAllBooksQuery(undefined);
  const [deleteBook] = useDeleteBookMutation();

  const handleDelete = async (id: string) => {
    try {
      await deleteBook(id).unwrap();
      toast("Book deleted successfully");
    } catch (error) {
      toast("Failed to delete book");
    }
  };

  if (isLoading) return <Loader />;

  return (
    <>


 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 p-6">
      {books?.data?.map((book: any) => (
        <Card
          key={book._id}
          className="group rounded-2xl border shadow-md bg-white dark:bg-gray-900 dark:border-gray-800 transition hover:shadow-xl hover:scale-[1.02]"
        >
          {/* Decorative Top Section */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-20 flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-white" />
          </div>

          {/* Info */}
          <CardHeader className="p-4 space-y-1">
            <CardTitle className="text-lg font-bold truncate">{book.title}</CardTitle>
            <p className="text-sm text-muted-foreground">by {book.author}</p>
          </CardHeader>

          <CardContent className="px-4 pb-4 space-y-3">
            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
                {book.genre}
              </Badge>
              <Badge
                className={book.available ? "bg-green-600 text-white" : "bg-red-600 text-white"}
              >
                {book.available ? "Available" : "Unavailable"}
              </Badge>
            </div>

            {/* Details */}
            <p className="text-sm text-gray-600 dark:text-gray-400">
              ISBN: <span className="font-medium">{book.isbn}</span>
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Copies: <span className="font-medium">{book.copies}</span>
            </p>

            {/* Actions */}
            <div className="flex flex-wrap gap-2 pt-3">
              <Link to={`/books/${book._id}`}>
                <Button variant="outline" size="sm">View</Button>
              </Link>
              <Link to={`/edit-book/${book._id}`}>
                <Button variant="outline" size="sm">Edit</Button>
              </Link>
              <Link to={`/borrow/${book._id}`}>
                <Button size="sm">Borrow</Button>
              </Link>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" variant="destructive">Delete</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Confirm Deletion</DialogTitle>
                    <DialogDescription>
                      Are you sure you want to delete{" "}
                      <span className="font-semibold">{book.title}</span>?
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => document.body.click()}>
                      Cancel
                    </Button>
                    <Button variant="destructive" onClick={() => handleDelete(book._id)}>
                      Delete
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>


    
</>
    


  );
}
