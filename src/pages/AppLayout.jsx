import { useEffect } from "react";
import Map from "../components/Map";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../contexts/FakeAuthContext";
import styles from "./AppLayout.module.css";
import { useNavigate } from "react-router-dom";
import User from "../components/User";

function AppLayout() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  useEffect(
    function () {
      if (!isAuthenticated) navigate("/");
    },
    [isAuthenticated, navigate],
  );
  return (
    <div className={styles.app}>
      <Sidebar />
      <Map />
      {isAuthenticated && <User />}
    </div>
  );
}

export default AppLayout;
