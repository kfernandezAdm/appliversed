import { Button, Nav, NavItem } from "reactstrap";
import { Link, useLocation } from "react-router-dom";

const navigation = [
  {
    title: "MAIN",
    href: "//dashboard/main",
    icon: "bi bi-speedometer2",
  },
  {
    title: "MARKETING",
    href: "/dashboard/marketing",
    icon: "bi bi-bell",
  },
  {
    title: "PERSONAL",
    href: "/dashboard/personal",
    icon: "bi bi-people",
  },
  {
    title: "FINANZAS",
    href: "/dashboard/fianzas",
    icon: "bi bi-cash-coin",
  },
  {
    title: "VENTAS",
    href: "/dashboard/ventas",
    icon: "bi bi-dollar-sign",
  },
  {
    title: "PRODUCTOS",
    href: "/dashboard/productos",
    icon: "bi bi-box",
  },
  {
    title: "PROJECT MANAGEMENT",
    href: "/dashboard/proyectos",
    icon: "bi bi-briefcase",
  },
  {
    title: "QUEJAS",
    href: "/dashboard/quejas",
    icon: "bi bi-chat-left-text",
  },
];

const Sidebar = () => {
  const showMobilemenu = () => {
    document.getElementById("sidebarArea").classList.toggle("showSidebar");
  };
  let location = useLocation();

  return (
    <div className="bg-dark">
      <div className="d-flex">
        <Button
          color="white"
          className="ms-auto text-white d-lg-none"
          onClick={() => showMobilemenu()}
        >
          <i className="bi bi-x"></i>
        </Button>
      </div>
      <div className="p-3 mt-2">
        <Nav vertical className="sidebarNav">
          {navigation.map((navi, index) => (
            <NavItem key={index} className="sidenav-bg">
              <Link
                to={navi.href}
                className={
                  location.pathname === navi.href
                    ? "active nav-link py-3"
                    : "nav-link py-3"
                }
              >
                <i className={navi.icon}></i>
                <span className="ms-3 d-inline-block">{navi.title}</span>
              </Link>
            </NavItem>
          ))}
        </Nav>
      </div>
    </div>
  );
};

export default Sidebar;
