import { useGetBorrowSummaryQuery } from "@/redux/api/bookApi";
import Loader from "@/components/Loader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BorrowSummary() {
  const { data: summary, isLoading } = useGetBorrowSummaryQuery(undefined);

  if (isLoading) return <Loader />;

  return (



    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold text-center mb-4 text-gray-800 dark:text-gray-100">
        Borrow Summary
      </h1>

      {summary?.data?.length > 0 ? (
        summary.data.map((item: any) => (
          <Card
            key={item.book.isbn}
            className="rounded-2xl border shadow-md bg-white dark:bg-gray-900 dark:border-gray-800"
          >
            {/* Header with gradient */}
            <CardHeader className="rounded-t-2xl bg-gradient-to-r from-indigo-500 to-purple-600 p-6">
              <CardTitle className="text-2xl font-bold text-white">
                {item.book.title}
              </CardTitle>
            </CardHeader>

            {/* Content */}
            <CardContent className="p-6 space-y-3 text-gray-700 dark:text-gray-300">
              <p>
                <span className="font-medium">✍️ Author:</span> {item.book.author}
              </p>
              <p>
                <span className="font-medium">📖 Genre:</span> {item.book.genre}
              </p>
              <p>
                <span className="font-medium">🔖 ISBN:</span> {item.book.isbn}
              </p>
              <p>
                <span className="font-medium">✅ Total Quantity Borrowed:</span>{" "}
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                  {item.totalQuantity}
                </span>
              </p>
            </CardContent>
          </Card>
        ))
      ) : (
        <p className="text-gray-500 dark:text-gray-400 text-center">
          No borrow records found.
        </p>
      )}
    </div>




  );
}
