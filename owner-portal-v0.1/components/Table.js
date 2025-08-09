
export default function Table({ columns, data }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.accessor} style={{ textAlign: 'left', padding: '8px', borderBottom: '1px solid #eee' }}>{c.Header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {columns.map((c) => (
                <td key={c.accessor} style={{ padding: '8px', borderBottom: '1px solid #f3f3f3' }}>
                  {c.Cell ? c.Cell(row[c.accessor], row) : row[c.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
