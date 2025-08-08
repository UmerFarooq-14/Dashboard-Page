import React from 'react'
import Layout from '../components/layout/layout'
import AddStudent from '../components/addStudent'
import StudentList from '../components/studentList'

const AddStudentComp = () => {
  return (
    <>
      <Layout>
        <div className='flex justify-end items-center p-2'> 
        <AddStudent/>
        </div>
        <div className='p-2 mt-4'>
        <StudentList/>

        </div>
      </Layout>
    </>
  )
}

export default AddStudentComp
