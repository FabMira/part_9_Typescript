import React from "react";
import { Alert, Snackbar } from "@mui/material";

interface NotificationProps {
  message: string;
  type: "error" | "success" | "warning" | "info";
  open: boolean;
  onClose: () => void;
}

const Notification = ({ message, type, open, onClose }: NotificationProps) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={5000}
      onClose={onClose}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
    >
      <Alert onClose={onClose} severity={type} sx={{ width: "100%" }}>
        {message}
      </Alert>
    </Snackbar>
  );
};

export default Notification;
