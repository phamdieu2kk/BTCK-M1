import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Link,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import Footer from "../pages/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import axios from "axios";
import { orange } from "@mui/material/colors";

const Login = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorPassword, setErrorPassword] = useState(false);

  const [user, setUser] = useState({
    data: null,
    isLoading: false,
  });

  useEffect(() => {
    (async () => {
      setUser((prev) => ({ ...prev, isLoading: true }));
      try {
        const { data } = await axios.get("http://localhost:3000/user");
        setUser({ data, isLoading: false });
      } catch (error) {
        console.error("Fetch user error:", error);
        setUser({ data: [], isLoading: false });
      }
    })();
  }, []);

  const handleLogin = () => {
    const matchedUser = user.data?.find(
      (item) => item.email === email && item.password === password
    );

    if (matchedUser) {
      setLoggedIn(true);
      sessionStorage.setItem("userSession", JSON.stringify(matchedUser));

      if (rememberMe) {
        localStorage.setItem("rememberedUser", JSON.stringify(matchedUser));
      }

      window.location.href = "/";
    } else {
      setLoggedIn(false);
      setErrorEmail(true);
      setErrorPassword(true);
    }
  };

  return (
    <>
      <Breadcrumbs
        paths={[
          { name: "Home", href: "/" },
          { name: "Login" },
        ]}
      />

      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        sx={{
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          p: 2,
        }}
      >
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin();
          }}
          sx={{
            width: 400,
            p: 4,
            backgroundColor: "rgba(255,255,255,0.95)",
            borderRadius: 3,
            boxShadow: 5,
          }}
        >
          <Typography variant="h5" mb={3} textAlign="center">
            Login
          </Typography>

          {/* Email Field */}
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrorEmail(false);
            }}
            error={errorEmail}
            helperText={errorEmail ? "Email không đúng" : ""}
            margin="normal"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 8,
              },
            }}
          />

          {/* Password Field */}
          <TextField
            fullWidth
            label="Mật khẩu"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrorPassword(false);
            }}
            error={errorPassword}
            helperText={errorPassword ? "Mật khẩu không đúng" : ""}
            margin="normal"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 8,
              },
            }}
          />

          {/* Remember Me */}
          <FormControlLabel
            control={
              <Checkbox
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                color="primary"
              />
            }
            label="Remember me"
            sx={{ mt: 1 }}
          />

          {/* Login Button */}
          <Button
            fullWidth
            variant="contained"
            type="submit"
            sx={{
              mt: 2,
              py: 1.5,
              fontWeight: "bold",
              borderRadius: 6,
              backgroundColor: "#ef9133ff",
              color: "#fff",
              textTransform: "uppercase",
              fontSize: "16px",
              "&:hover": {
                backgroundColor: "#ea7a2bff",
              },
            }}
          >
            Login
          </Button>

          {/* Forgot Password */}
          <Box mt={2} textAlign="left">
            <Link
              href="/forgot-password"
              underline="hover"
              sx={{
                color: "black",
                "&:hover": {
                  color: "#000000ff",
                },
              }}
            >
              Lost your password?
            </Link>
          </Box>
        </Box>
      </Box>

      <Footer />
    </>
  );
};

export default Login;
