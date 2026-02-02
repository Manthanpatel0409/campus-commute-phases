import "./App.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Homepage from "./pages/Homepage";
import Body from "./pages/Body";

const App = () => {
  return (
    <Provider store={appStore}>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body />}>
            <Route index element={<Homepage />} /> {/* Default route */}
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            {/*
              =========================
              PHASE 2+: Registration Form
              Enable later:
              - import ApplyPass from "./pages/ApplyPass";
              - <Route path="/applypass" element={<ApplyPass />} />
              =========================
            */}

            {/*
              =========================
              PHASE 4: Download Pass / View Pass
              Enable later:
              - import ViewPass from "./pages/ViewPass";
              - <Route path="/viewpass" element={<ViewPass />} />
              =========================
            */}

            {/*
              =========================
              OPTIONAL (Not in Phase 1 scope)
              Enable later if you want:
              - import About from "./pages/About";
              - import Help from "./pages/Help";
              - <Route path="/about" element={<About />} />
              - <Route path="/help" element={<Help />} />
              =========================
            */}
          </Route>

          {/*
            =========================
            PHASE 5: Admin Dashboard
            Enable later:
            - import Admin_Login from "./admin_pages/Admin_Login";
            - import Admin_Home from "./admin_pages/Admin_Home";
            - import Manage_Bus from "./admin_pages/Manage_Bus";
            - import Manage_Students from "./admin_pages/Manage_Students";
            - import Manage_College from "./admin_pages/Manage_College";
            - <Route path="/admin/login" element={<Admin_Login />} />
            - <Route path="/admin/home" element={<Admin_Home />} />
            - <Route path="/admin/bus-management" element={<Manage_Bus />} />
            - <Route path="/admin/student-details" element={<Manage_Students />} />
            - <Route path="/admin/college-details" element={<Manage_College />} />
            =========================
          */}
        </Routes>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
