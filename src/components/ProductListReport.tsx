import { ProductType } from "../expense-tracker/Types";

interface ProductListReportProps {
  products: ProductType[];
  total: number;
  handleDelete: (id: number) => void;
}

const ProductListReport = ({
  products,
  total,
  handleDelete,
}: ProductListReportProps) => {
  return (
    <div>
      <table className="w-[60%] border border-gray-400">
        <thead>
          <tr>
            <th className="border border-gray-400 text-center">Name</th>
            <th className="border border-gray-400 text-center">Description</th>
            <th className="border border-gray-400 text-center">Cost</th>
            <th className="border border-gray-400 text-center">Category</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="border border-gray-400 text-center">
                {product.name}
              </td>
              <td className="border border-gray-400 text-center">
                {product.description}
              </td>
              <td className="border border-gray-400 text-center">
                ${product.cost}
              </td>
              <td className="border border-gray-400 text-center">
                {product.category.name}
              </td>
              <td>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="bg-amber-300 border-2 hover:bg-amber-200"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          <tr>
            <td className="border border-gray-400 text-center">
              Total amount ={" "}
            </td>
            <td className="border border-gray-400 text-center"></td>
            <td className="border border-gray-400 text-center">${total}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ProductListReport;
