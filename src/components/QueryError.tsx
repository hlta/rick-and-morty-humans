export default function QueryError({ message = 'Something went wrong' }: { message?: string }) {
  return (
    <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
      <h2 className="text-lg font-semibold">{message}</h2>
      <p>Please try again later.</p>
    </div>
  );
}