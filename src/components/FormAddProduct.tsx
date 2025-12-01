import { zodResolver } from "@hookform/resolvers/zod";
import CategorySelector from "./CategorySelector";
import { FieldValues, useForm } from "react-hook-form";
import { z } from "zod";
import { productList } from "../expense-tracker/Products/ProductList";
import { Product } from "../expense-tracker/Products/Product";

const schema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters." }),
  description: z
    .string()
    .min(3, { message: "Description must be at least 3 Characters" }),
  cost: z
    .number()
    .min(0, { message: "Cost must be 0 or greater" })
    .max(10_000, { message: "Cost must be under $10,000" }),
  category: z
    .number()
    .refine((val) => val !== 0, { message: "Must Select Category" }),
});

type FormData = z.infer<typeof schema>;

const FormAddProduct = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    const nextId = productList.getAll().length + 1;
    const categories = productList.getCategoryNames();
    const category = categories.find((c) => c.id === data.category);

    if (!category) {
      console.log("selected category not found");
      return;
    }

    const newProduct = new Product(
      nextId,
      data.name,
      data.description,
      data.cost,
      category
    );
    productList.addProduct(newProduct);
  };

  const onError = (errors: any) => {
    console.log("Form errors:", errors);
  };

  const categoryNames = Array.from(new Set(productList.getCategoryNames()));

  return (
    <div>
      <h1>Expense Tracker</h1>
      <h2>Add Product</h2>
      <form
        className="flex flex-col w-2xs"
        onSubmit={handleSubmit(onSubmit, onError)}
      >
        <label htmlFor="">Name</label>
        <input
          {...register("name")}
          className="border bg-amber-200 focus:bg-amber-100"
          type="text"
        />
        <p className="text-red-500">{errors.name && errors.name.message}</p>
        <label htmlFor="">Description</label>
        <input
          {...register("description")}
          className="border bg-amber-200 focus:bg-amber-100"
          type="text"
        />
        <p className="text-red-500">
          {errors.description && errors.description.message}
        </p>
        <label htmlFor="">Cost</label>
        <input
          {...register("cost", { valueAsNumber: true })}
          className="border bg-amber-200 focus:bg-amber-100"
          type="number"
        />
        <p className="text-red-500">{errors.cost && errors.cost.message}</p>
        <label htmlFor="">Category</label>
        <select
          className="border bg-amber-200 focus:bg-amber-100"
          {...register("category", { valueAsNumber: true })}
        >
          <option value="0">Select Category</option>
          {categoryNames.map((categoryName) => (
            <option value={categoryName.id} key={categoryName.id}>
              {categoryName.name}
            </option>
          ))}
        </select>
        <p className="text-red-500">
          {errors.category && errors.category.message}
        </p>
        <button className="bg-amber-400 w-40 mt-6">Add Expense</button>
      </form>
      <CategorySelector />
    </div>
  );
};

export default FormAddProduct;
