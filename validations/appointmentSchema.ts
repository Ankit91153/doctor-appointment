import * as Yup from "yup";
export const appointmentSchema = Yup.object({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),
  
    phone: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
      .required("Phone number is required"),
  
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
  
    reason: Yup.string()
      .min(10, "Reason must be at least 10 characters")
      .required("Reason is required"),
  
    date: Yup.string().required("Date is required"),
  
    // eventType: Yup.string().required("Please select an event type"),
  });