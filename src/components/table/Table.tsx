import type { Actions, Columns } from "../../types/table";
import { Button } from "../button/Button";

interface TableProps<T> {
  columns: Columns<T>[];
  data: T[];
  actions?: Actions<T>[];
}

export const Table = <T,>({ columns, data, actions }: TableProps<T>) => {
  return (
    <div className="max-h-150 overflow-auto rounded-lg shadow-lg" role="region" aria-label="Data table" tabIndex={0}>
      <table className="w-full border-collapse" role="table" aria-label="Character Data Table">
        <caption className="sr-only">List of characters with their details</caption>
        <thead className="bg-blue-500 text-white sticky top-0 z-10">
          <tr>
            {columns.map((column) => (
              <th
                scope="col"
                className="px-4 py-2 sm:px-6 sm:py-3 text-left text-sm font-semibold"
                key={String(column.key)}
              >
                {column.label}
              </th>
            ))}
            {actions && (
              <th scope="col" className="px-4 py-2 sm:px-6 sm:py-3 text-left text-sm font-semibold">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.length ? data.map((item, index) => (
            <tr
              className="hover:bg-gray-50 transition-colors duration-150"
              key={index}
            >
              {columns.map((column) =>
                column.key === "image" ? (
                  <td className="px-4 py-2 sm:px-6 sm:py-3" key={String(column.key)}>
                    <img
                      src={String(item[column.key])}
                      alt="character"
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </td>
                ) : (
                  <td
                    className="px-4 py-2 text-sm sm:px-6 sm:py-3 text-gray-700 truncate max-w-xs"
                    key={String(column.key)}
                  >
                    {String(item[column.key])}
                  </td>
                )
              )}
              {actions && (
                <td className="px-4 py-2 sm:px-6 sm:py-3">
                  <div className="flex gap-2">
                    {actions.map((action) => (
                      <Button
                        key={action.key}
                        onClick={() => action.action(item)}
                        ariaLabel={action.ariaLabel}
                        className="px-3 py-1 hover:bg-blue-600 text-sm rounded-md transition-colors duration-150 shadow-sm"
                      >
                        {action.label}
                      </Button>
                    ))}
                  </div>
                </td>
              )}
            </tr>
          )) : (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="px-4 py-2 sm:px-6 sm:py-3 text-center text-gray-500">
                No data available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
