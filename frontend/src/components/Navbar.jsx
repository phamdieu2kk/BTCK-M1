import React from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Stack,
  Menu,
  MenuItem,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, useLocation } from "react-router-dom";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import logo from "../assets/logo.png";

export default function Navbar({ isLoggedIn, onLogout }) {
  const location = useLocation();
  const [openDrawer, setOpenDrawer] = React.useState(false);
  const [anchorElPage, setAnchorElPage] = React.useState(null);

  const handleOpen = (setter) => (event) => setter(event.currentTarget);
  const handleClose = (setter) => () => setter(null);

  const isActive = (path) => location.pathname === path;

  const navLinkStyle = (active) => ({
    color: active ? "#1976d2" : "#555",
    fontWeight: 600,
    fontFamily: "Roboto, sans-serif",
    textTransform: "none",
    borderBottom: active ? "2px solid #1976d2" : "2px solid transparent",
    borderRadius: 0,
    transition: "border-bottom 0.2s ease-in-out",
    fontSize: "15px",
  });

  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar
        sx={{
          maxWidth: "1200px",
          width: "100%",
          mx: "auto",
          py: 1.5,
          px: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <Box sx={{ display: "flex", alignItems: "center", mr: 6 }}>
          <Link to="/">
            <img src={logo} alt="EduPress Logo" style={{ width: 150 }} />
          </Link>
        </Box>

        {/* Desktop Menu */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            gap: 2,
            alignItems: "center",
          }}
        >
          <Button component={Link} to="/" sx={navLinkStyle(isActive("/"))}>
            Home
          </Button>
          <Button
            component={Link}
            to="/courses"
            sx={navLinkStyle(location.pathname.startsWith("/courses"))}
          >
            Courses
          </Button>
          <Button
            component={Link}
            to="/blog"
            sx={navLinkStyle(isActive("/blog"))}
          >
            Blog
          </Button>

          <Button
            onClick={handleOpen(setAnchorElPage)}
            endIcon={<ArrowDropDownIcon />}
            sx={navLinkStyle(location.pathname.startsWith("/page"))}
          >
            Page
          </Button>
          <Menu
            anchorEl={anchorElPage}
            open={Boolean(anchorElPage)}
            onClose={handleClose(setAnchorElPage)}
          >
            <MenuItem
              component={Link}
              to="/contact"
              onClick={handleClose(setAnchorElPage)}
            >
              Contact Us
            </MenuItem>
            <MenuItem
              component={Link}
              to="/faqs"
              onClick={handleClose(setAnchorElPage)}
            >
              Faqs
            </MenuItem>
            <MenuItem
              component={Link}
              to="/error"
              onClick={handleClose(setAnchorElPage)}
            >
              Error
            </MenuItem>
          </Menu>

          <Button
            component={Link}
            to="/learnpress-addons"
            sx={navLinkStyle(isActive("/learnpress-addons"))}
          >
            LearnPress Add-On
          </Button>
          <Button
            component={Link}
            to="/premium-themes"
            sx={navLinkStyle(isActive("/premium-themes"))}
          >
            Premium Theme
          </Button>
        </Box>

        {/* Auth Buttons */}
        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            ml: 4,
          }}
        >
          {!isLoggedIn ? (
            <>
              <Button
                component={Link}
                to="/login"
                sx={{
                  backgroundColor: "#F28B82",
                  color: "#fff",
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: 2,
                  px: 3,
                  py: 1,
                  minWidth: 100,
                  fontFamily: "Roboto, sans-serif",
                  "&:hover": { backgroundColor: "#e57373" },
                }}
              >
                Login
              </Button>
              <Button
                component={Link}
                to="/register"
                sx={{
                  backgroundColor: "#1976d2",
                  color: "#fff",
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: 2,
                  px: 3,
                  py: 1,
                  minWidth: 100,
                  fontFamily: "Roboto, sans-serif",
                  "&:hover": { backgroundColor: "#1565c0" },
                }}
              >
                Sign Up
              </Button>
            </>
          ) : (
            <>
              <Button
                component={Link}
                to="/profile"
                variant="text"
                color="primary"
                sx={{
                  textTransform: "none",
                  fontWeight: 500,
                  fontFamily: "Roboto, sans-serif",
                }}
              >
                Profile
              </Button>
              <Button
                onClick={onLogout}
                variant="outlined"
                color="secondary"
                sx={{
                  textTransform: "none",
                  fontWeight: 500,
                  fontFamily: "Roboto, sans-serif",
                }}
              >
                Logout
              </Button>
            </>
          )}
        </Stack>

        {/* Mobile Icon */}
        <IconButton
          edge="end"
          onClick={() => setOpenDrawer(true)}
          sx={{ display: { xs: "inline-flex", md: "none" } }}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
      >
        <List sx={{ width: 240 }}>
          {[
            { title: "Home", path: "/" },
            { title: "Courses", path: "/courses" },
            { title: "Blog", path: "/blog" },
            { title: "Contact Us", path: "/contact" },
            { title: "Faqs", path: "/faqs" },
            { title: "Error", path: "/error" },
            { title: "LearnPress Add-On", path: "/learnpress-addons" },
            { title: "Premium Theme", path: "/premium-themes" },
          ].map((item) => (
            <ListItem
              key={item.title}
              button
              component={Link}
              to={item.path}
              onClick={() => setOpenDrawer(false)}
            >
              <ListItemText primary={item.title} />
            </ListItem>
          ))}

          {!isLoggedIn ? (
            <>
              <ListItem
                button
                component={Link}
                to="/login"
                onClick={() => setOpenDrawer(false)}
              >
                <ListItemText primary="Login" />
              </ListItem>
              <ListItem
                button
                component={Link}
                to="/register"
                onClick={() => setOpenDrawer(false)}
              >
                <ListItemText primary="Register" />
              </ListItem>
            </>
          ) : (
            <>
              <ListItem
                button
                component={Link}
                to="/profile"
                onClick={() => setOpenDrawer(false)}
              >
                <ListItemText primary="Profile" />
              </ListItem>
              <ListItem
                button
                onClick={() => {
                  onLogout();
                  setOpenDrawer(false);
                }}
              >
                <ListItemText primary="Logout" />
              </ListItem>
            </>
          )}
        </List>
      </Drawer>
    </AppBar>
  );
}
