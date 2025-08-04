export default function CharacterSkeleton() {
  return (
    <ul className="space-y-2">
      {Array.from({ length: 8 }).map((_, i) => (
        <li
          key={i}
          className="h-6 bg-gray-200 rounded animate-pulse w-48"
        ></li>
      ))}
    </ul>
  );
}