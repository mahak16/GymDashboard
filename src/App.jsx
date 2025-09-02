import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import GymDashboard from "./components/GymDashboard";
import MembersList from "./components/MemberList";
import FullMembersList from "./pages/FullMemberList";
import AddMemberForm from "./pages/AddMemberForm";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        {/* Dashboard Page */}
        <Route
          path="/"
          element={
            <>
              <GymDashboard />
              <MembersList />
              <AddMemberForm />
            </>
          }
        />

        {/* Full Table Page */}
        <Route
          path="/members/full"
          element={
            <>
              <FullMembersList />
              <AddMemberForm />
            </>
          }
        />

        {/* Add Member Only Page */}
        <Route
          path="/members/new"
          element={
            <>
              <AddMemberForm />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}