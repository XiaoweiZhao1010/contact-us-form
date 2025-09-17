import { useState, useEffect } from "react";

export default function Toast({ message, duration = 3000, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setVisible(true);

      const timer = setTimeout(() => {
        setVisible(false);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [message, duration]);

  // Call onClose after animation ends
  useEffect(() => {
    if (!visible && message) {
      const timer = setTimeout(() => {
        onClose && onClose();
      }, 300); // match CSS transition duration
      return () => clearTimeout(timer);
    }
  }, [visible, message, onClose]);

  if (!message) return null;

  return (
    <div
      className="toast"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(-20px)",
        transition: "opacity 0.3s ease-in-out, transform 0.3s ease-in-out",
      }}
    >
      <span className="toast-message-first">{message.title}</span>
      <br />
      <span className="toast-message-second">{message.body}</span>
    </div>
  );
}
