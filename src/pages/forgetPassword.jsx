import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useFormik } from "formik"
import { Link, useNavigate } from "react-router-dom"
import * as Yup from "yup"
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../firebase"
import { toast } from "sonner"
import { useState } from "react"


export default function ForgetPassword() {
  const navigate = useNavigate()
  const [loading, setloading] = useState(false)
  
  const initialValues = {
    email: ""
  }
  const forgetPasswordSchema = Yup.object().shape({
    email: Yup.string().email("Invalid Email").required("Email is required")
  })
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: forgetPasswordSchema,
    onSubmit: async (values) => {
      setloading(true)
      try {
        await sendPasswordResetEmail(auth, values.email)
        toast("Password reset email send to your gmail account")
        formik.resetForm()
        navigate("/login")

      } catch (error) {
        toast(error.message)
      } finally {
        setloading(false)
      }
    }
  })
  return (
    <div className="flex justify-center items-center h-screen">

      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Forget Password</CardTitle>
          <CardDescription>
            Enter your email address and we'll send you a link to reset your password
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                />
              </div>
              {formik.errors.email && formik.touched.email && (
                <span className="text-red-500 text-[12px]">{formik.errors.email}</span>
              )}
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button
            variant="blue"
            onClick={() => {
              formik.submitForm()
            }}
            disabled={loading}
            className="w-full">
            {loading ? "Reset Email Sending..." : "Reset Email Send"}
          </Button>
          <p className="text-sm text-center">
            Remeber your Password?{" "}
            <Link to={"/login"}
              className="underline cursor-pointer">
              Back to Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
