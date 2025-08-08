
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { collection, query, doc, deleteDoc, onSnapshot, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { Trash, Pencil } from "lucide-react";
import { toast } from "sonner";




export default function StudentList() {
  const [students, setStudents] = useState([])
  const init = async() => {
    const q = query(collection(db, "add-student")) 
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const data = [];
      querySnapshot.forEach((doc) => {
        // console.log(doc.data().email)
        const combinedDatawithId = { ...doc.data(), id: doc?.id }
        data.push(combinedDatawithId);
      });
      setStudents(data)
    });
    return unsubscribe
  }

  const deleteData = async(id)=>{
    try {
      const documentRef = doc(db,"add-student",id)
      await deleteDoc(documentRef);
      toast("Student Record has been deleted")

    } catch (error) {
      toast(error.message)
    }
  }

  useEffect(() => {
    init()
  }, [])

  return (

    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead >Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {students.map((student) => (
            <TableRow key={student.id}>
              <TableCell className="font-medium">{student.id}</TableCell>
              <TableCell>{student.name}</TableCell>
              <TableCell>{student.email}</TableCell>
              <TableCell>{student.phone}</TableCell>

              <TableCell className=" flex gap-5 ">
                <Pencil
                  size={16}
                  className="cursor-pointer"    
                />
                <Trash
                  size={16}
                onClick={() => {
                  deleteData(student.id)
                }}
                />
                <span className="ml-4">
                  <input type="checkbox" />
                </span>
              </TableCell>

            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  )
}
