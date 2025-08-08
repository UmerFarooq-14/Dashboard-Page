import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import SignUp from "./pages/signUp";
import ForgetPassowrd from "./pages/forgetPassword"
import NoPage from "./pages/noPage";
import AddStudentComp from "./pages/addStudentComp";
import ProtectedRoute from "./ProtectedRoute";
const Router = () => {
    return (
        <div>
            <BrowserRouter>
                <Routes>

                    <Route path="/" element={<Login />} />
                    <Route path="login" element={<Login />} />
                    <Route path="signUp" element={<SignUp />} />
                    <Route path="forgetPassword" element={<ForgetPassowrd />} />
                    <Route path="addStudentComp" element={
                        <ProtectedRoute>
                            <AddStudentComp />
                        </ProtectedRoute>
                    } />
                    <Route path="*" element={<NoPage />} />

                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default Router
