function Skeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="border border-gray-200 rounded-lg shadow-sm overflow-hidden
                 bg-white dark:bg-gray-800 dark:border-gray-700 animate-pulse"
    >
      {/* Imagem */}
      <div className="w-full aspect-square bg-gray-200 dark:bg-gray-700" />

      {/* Conteúdo */}
      <div className="p-4 flex flex-col gap-3">
        <div className="h-5 w-3/4 rounded bg-gray-200 dark:bg-gray-700"></div>
        <div className="h-5 w-1/2 rounded bg-gray-200 dark:bg-gray-700"></div>
        <div className="h-6 w-24 rounded bg-gray-200 dark:bg-gray-700"></div>
        <div className="h-4 w-20 rounded bg-gray-200 dark:bg-gray-700"></div>
        <div className="h-10 w-full rounded-md bg-gray-200 dark:bg-gray-700"></div>
        <span className="sr-only">Carregando produto...</span>
      </div>
    </div>
  );
}

export default Skeleton;
