import React, { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";

function Crud() {
  const [menuItems, setMenuItems] = useState(["Pizza", "Burger", "Pasta","Sandwich"]);
  const [showMenu, setShowMenu] = useState(false);

  const handleMenuClick = () => setShowMenu(!showMenu);

  const handleAddDish = () => {
    const newDish = prompt("Enter the name of the new dish:");
    if (newDish) {
      setMenuItems([...menuItems, newDish]);
    }
  };

  const handleEditDish = () => {
    const dishName = prompt(
      `Enter the name of the dish to edit:\nAvailable: ${menuItems.join(", ")}`
    );
    if (dishName && menuItems.includes(dishName)) {
      const newName = prompt("Enter the new name for the dish:");
      if (newName) {
        setMenuItems(
          menuItems.map((item) => (item === dishName ? newName : item))
        );
      }
    } else {
      alert("Dish not found!");
    }
  };

  const handleDeleteDish = () => {
    const dishName = prompt(
      `Enter the name of the dish to delete:\nAvailable: ${menuItems.join(", ")}`
    );
    if (dishName && menuItems.includes(dishName)) {
      setMenuItems(menuItems.filter((item) => item !== dishName));
    } else {
      alert("Dish not found!");
    }
  };

  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" sx={{ backgroundColor: "#bc5f18ff" }}>
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography
              className="fw-bold fs-2"
              variant="h6"
              component="div"
              sx={{ flexGrow: 1 }}
            >
              Restaurant
            </Typography>
            <Button color="inherit">Login</Button>
          </Toolbar>
        </AppBar>
      </Box>

      <div id="hero">
        <div className="d-flex justify-content-center align-items-center h-100">
          <div
            id="herocen"
            className="card shadow p-3 text-center"
            style={{ minWidth: "300px" }}
          >
            <button className="btn btn-primary m-1" onClick={handleMenuClick}>
              Our Menu
            </button>
            <button className="btn btn-success m-1" onClick={handleAddDish}>
              Add Dish
            </button>
            <button className="btn btn-primary m-1" onClick={handleEditDish}>
              Edit Dish
            </button>
            <button className="btn btn-danger m-1" onClick={handleDeleteDish}>
              Delete Dish
            </button>

            {showMenu && menuItems.length > 0 && (
              <div className="mt-3">
                <h4>Menu Items:</h4>
                <ul className="list-group">
                  {menuItems.map((item, index) => (
                    <li key={index} className="list-group-item border-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {showMenu && menuItems.length === 0 && <p>No dishes available.</p>}
          </div>
        </div>
      </div>
    </>
  );
}

export default Crud;
