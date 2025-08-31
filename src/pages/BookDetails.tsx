import { useGetBookByIdQuery } from "@/redux/api/bookApi";
import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Loader from "@/components/Loader";

export default function BookDetails() {
  const { id } = useParams();
  const { data: book, isLoading } = useGetBookByIdQuery(id);

  if (isLoading) return <Loader />;
  if (!book)
    return (
      <div className="text-center text-gray-500 mt-10">Book not found</div>
    );

  return (
    <>
    <div className="max-w-3xl mx-auto p-6">
  <Card className="rounded-2xl border shadow-md bg-white dark:bg-gray-900 dark:border-gray-800">
    {/* Header with gradient */}
    <CardHeader className="rounded-t-2xl bg-gradient-to-r from-indigo-500 to-purple-600 p-6">
      <CardTitle className="text-2xl font-bold text-white">
        {book.data.title}
      </CardTitle>
      <p className="text-sm text-purple-100">by {book.data.author}</p>
    </CardHeader>

    {/* Body */}
    <CardContent className="p-6 space-y-4 text-gray-700 dark:text-gray-300">
      <p>
        <span className="font-medium">📚 Genre:</span> {book.data.genre}
      </p>
      <p>
        <span className="font-medium">🔖 ISBN:</span> {book.data.isbn}
      </p>
      <p>
        <span className="font-medium">📝 Description:</span>{" "}
        {book.data.description || "N/A"}
      </p>
      <p>
        <span className="font-medium">📦 Copies:</span> {book.data.copies}
      </p>
      <p>
        <span className="font-medium">✅ Available:</span>{" "}
        <span
          className={
            book.data.available
              ? "text-green-600 dark:text-green-400 font-semibold"
              : "text-red-600 dark:text-red-400 font-semibold"
          }
        >
          {book.data.available ? "Yes" : "No"}
        </span>
      </p>
    </CardContent>
  </Card>
</div>

    </>
  );
}
