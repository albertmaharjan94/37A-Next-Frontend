"use client";
import { useForm } from "react-hook-form";
import { IsEmail } from "class-validator";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";

export class LoginDto {
    @IsEmail({}, { message: "Invalid email address" })
    email: string = "";
}
export default function Page() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({
    defaultValues: {
      email: "",
    },
    resolver: classValidatorResolver(LoginDto),
  });
  const onSubmit = (data: LoginDto) => {
    alert(`Submitted email: ${data.email}`);
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
          placeholder="Enter your email"
          className="border p-2"
        />
        {errors.email && (
          <span className="text-red-500">{errors.email.message}</span>
        )}
        <button type="submit" className="border p-2">
          Submit
        </button>
      </form>
    </div>
  );
}


// Create a register form
// Implement validation using class-validator and react-hook-form
// attributes -> email, username, password
// useForm, classValidatorResolver, IsEmail, Length, Matches
// page: http://localhost:3005/example/state/register
