import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useFormik } from "formik"
import * as Yup from "yup"
import { collection, addDoc, serverTimestamp, doc, updateDoc, where, query, getDoc, getDocs } from "firebase/firestore";
import { db } from "../firebase"
import { toast } from "sonner"
import { useEffect, useState } from "react"
import { Flag } from "lucide-react"

export default function AddStudent({ editStudent, setEditStudent, open, setOpen }) {
  const [loading, setloading] = useState(false);

  const initialValues = {
    name: "",
    email: "",
    phone: "",
  }
  const addStudentSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string().min(10, "Invalid Phone Number").required("Phone Number is required")
  })
  const formik = useFormik({
    initialValues: initialValues,
    enableReinitialize: true,
    validationSchema: addStudentSchema,
    onSubmit: async (values) => {
      try {
        setloading(true)
        const collectionRef = collection(db, "add-student")
        const data = {
          name: values.name,
          email: values.email,
          phone: values.phone,
          timestamp: serverTimestamp()
        }
        if (editStudent) {
          const docRef = doc(collectionRef, editStudent.id)
          await updateDoc(docRef, { ...values })
          toast("Student Record Updated")
          setOpen(false)
        } else {
          const q = query(collection(db, "add-student"), where("email", "==", values.email));
          const querySnapshot = await getDocs(q)
          if (!querySnapshot.empty) {
            toast("This  email has already exist")
            return
          } else {
            const docRef = await addDoc(collectionRef, data);
            toast("Student record has been added")
          }
          formik.resetForm();
          setOpen(false)
          setEditStudent(null)
        
        }
      } catch (error) {
        toast(error.message)
      } finally {
        setloading(false)
      }
    }
  })

  useEffect(() => {
    if (editStudent) {
      formik.setValues({
        name: editStudent.name || "",
        email: editStudent.email || "",
        phone: editStudent.phone || ""
      })
    }
  }, [editStudent])

  return (
    <Dialog open={open} openChange={setOpen}>
      <form>
{/* 
        <DialogTrigger asChild>
          <Button variant="blue">Add Student</Button>
        </DialogTrigger> */}

        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editStudent ? "Edit Student" : "Add Student"}</DialogTitle>
            <DialogDescription>
              Please insert your details below
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formik.values.name}
                onChange={formik.handleChange}
                placeholder="Enter your name" />
            </div>
            {formik.errors.name && formik.touched.name && (
              <span className="text-red-500 text-[12px]">{formik.errors.name}</span>
            )}
            <div className="grid gap-3">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                placeholder="Enter your email" />
            </div>
            {formik.errors.email && formik.touched.email && (
              <span className="text-red-500 text-[12px]">{formik.errors.email}</span>
            )}
            <div className="grid gap-3">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone"
                name="phone"
                type="telephone"
                value={formik.values.phone}
                onChange={formik.handleChange}
                placeholder="Enter your contact number" />
            </div>
            {formik.errors.phone && formik.touched.phone && (
              <span className="text-red-500 text-[12px]">{formik.errors.phone}</span>
            )}

          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline"
              onClick={()=>{
                setOpen(false)
                setEditStudent(null)
              }}>Cancel</Button>
            </DialogClose>
            <Button variant="blue" onClick={() => {
              formik.submitForm()
            }}
              disabled={loading}
            >
              {loading ? "Saving..." : editStudent ? "Update" : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog >
  )
}




