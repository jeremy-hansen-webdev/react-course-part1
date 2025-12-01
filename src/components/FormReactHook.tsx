
import { FieldValues, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters." }),
  age: z
    .number()
    .min(18, { message: "Number must be 18 or greater to continue." }),
});

type FormData = z.infer<typeof schema>;

const FormReactHook = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FieldValues) => console.log(data);

  const onError = (errors: any) => {
    console.log("Form errors:", errors.name.type);
  };

  return (
    <div>
      <form
        className="flex flex-col w-[25%]"
        onSubmit={handleSubmit(onSubmit, onError)}
        action=""
      >
        <label htmlFor="Name">Name</label>
        <input
          {...register("name")}
          className="bg-amber-100 border-2"
          type="text"
        />
        <p className="text-red-500">{errors.name && errors.name.message}</p>
        <label htmlFor="Age">Age</label>
        <input
          {...(register("age"), { valueAsNumber: true })}
          className="bg-amber-100 border-2"
          type="number"
        />
        <p className="text-red-500">{errors.age && errors.age.message}</p>

        <button disabled={!isValid} className="bg-amber-400 w-20 self-center mt-4">Submit</button>
      </form>
    </div>
  );
};

export default FormReactHook;
