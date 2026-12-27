import { Navbar } from "@/components/navbar";
import ComponentDemo from "../ComponentsDemo";

const NavbarPage = () => {
  const usageCode = `

<nav class="navbar">
  <div class="logo">Logo</div>

  <div class="nav-links">
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/customer">Customer</a>
  </div>

  <button class="profile-button">Profile</button>
</nav>


/* CSS */

.navbar {
  width: 100%;
  height: 96px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 36px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

.logo {
  color: #0f172a;
  font-size: 24px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-links a {
  color: #0f172a;
  font-size: 24px;
  text-decoration: none;
}

.profile-button {
  min-width: 168px;
  height: 64px;
  border: none;
  border-radius: 8px;
  background: #4f35f5;
  color: white;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
}`;

  return (
    <ComponentDemo code={usageCode}>
      <Navbar />
    </ComponentDemo>
  );
};

export default NavbarPage;