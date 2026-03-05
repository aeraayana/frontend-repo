import React from "react";
import './table.css';

const Table = ({ columns, data }) => {
    return (
        <div style={{ overflowX: "auto" }}>
        <table className="custom-table">
            <thead>
            <tr>
                {columns.map((col, index) => (
                <th key={index}>{col.header}</th>
                ))}
            </tr>
            </thead>

            <tbody>
            {data.length === 0 ? (
                <tr>
                <td colSpan={columns.length} style={{ textAlign: "center" }}>
                    No data available
                </td>
                </tr>
            ) : (
                data.map((row, rowIndex) => (
                <tr key={rowIndex}>
                    {columns.map((col, colIndex) => (
                    <td key={colIndex}>
                        {col.render ? col.render(row[col.accessor], row) : row[col.accessor]}
                    </td>
                    ))}
                </tr>
                ))
            )}
            </tbody>
        </table>
        </div>
    );
};

export default Table;