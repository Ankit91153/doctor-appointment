"use client";

import { Formik, Form, Field, ErrorMessage, useFormikContext } from "formik";
import { useEffect, useState } from "react";
import { appointmentSchema } from "@/validations/appointmentSchema";
import { formatSlotRange } from "@/utils/formatSlotRange";
import { getEventTypes, getAvailability } from "@/services/calendlyService";

type TimeSlot = {
  start_time: string;
};

type EventType = {
  uri: string;
  name: string;
  duration: number;
};

/* ---------------- Slot Watcher ---------------- */
function SlotWatcher({
  fetchAvailability,
}: {
  fetchAvailability: (date: string, eventType: string) => void;
}) {
  const { values } = useFormikContext<any>();

  useEffect(() => {
    if (!values.date || !values.appointmentType) return;
    fetchAvailability(values.date, values.appointmentType);
  }, [values.date, values.appointmentType]);

  return null;
}

/* ---------------- Main Component ---------------- */
export default function AppointmentForm() {
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [eventTypes, setEventTypes] = useState<EventType[]>([]);

  const today = new Date().toISOString().split("T")[0];

  /* Fetch Event Types */
  useEffect(() => {
    const fetchEventTypes = async () => {
      try {
        const data = await getEventTypes();
        setEventTypes(data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchEventTypes();
  }, []);

  /* Fetch Availability */
  const fetchAvailability = async (date: string, eventTypeUri: string) => {
    try {
      const data = await getAvailability(date, eventTypeUri);
      setSlots(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Formik
      initialValues={{
        name: "",
        phone: "",
        email: "",
        reason: "",
        date: "",
        appointmentType: "",
        time: "",
      }}
      validationSchema={appointmentSchema}
      onSubmit={async (values, { resetForm }) => {

        const selectedType = eventTypes.find(
          (t) => t.uri === values.appointmentType
        );
        if (!selectedType) return;


        const slug = selectedType.uri.split("/").pop();

        const calendlyUrl =
          `https://calendly.com/doctor-name/${slug}` +
          `?name=${encodeURIComponent(values.name)}` +
          `&email=${encodeURIComponent(values.email)}`;

        window.open(calendlyUrl, "_blank", "noopener,noreferrer");
      }}
    >
      {({ values, isSubmitting }) => (
        <Form className="max-w-md mx-auto p-6 space-y-4 bg-white border border-black rounded-lg text-black">
          <h2 className="text-xl font-semibold text-center">
            Book Appointment
          </h2>

          {/* Slot Watcher */}
          <SlotWatcher fetchAvailability={fetchAvailability} />

          {/* Name */}
          <div>
            <Field
              name="name"
              placeholder="Patient Name"
              className="w-full px-3 py-2 border border-black rounded-md text-sm
                         placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-black"
            />
            <ErrorMessage name="name" component="p" className="text-xs mt-1" />
          </div>

          {/* Phone */}
          <div>
            <Field
              name="phone"
              placeholder="Phone Number"
              className="w-full px-3 py-2 border border-black rounded-md text-sm
                         placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-black"
            />
            <ErrorMessage name="phone" component="p" className="text-xs mt-1" />
          </div>

          {/* Email */}
          <div>
            <Field
              name="email"
              placeholder="Email"
              className="w-full px-3 py-2 border border-black rounded-md text-sm
                         placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-black"
            />
            <ErrorMessage name="email" component="p" className="text-xs mt-1" />
          </div>

          {/* Reason */}
          <div>
            <Field
              as="textarea"
              name="reason"
              placeholder="Reason for visit"
              className="w-full px-3 py-2 border border-black rounded-md text-sm
                         placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-black
                         resize-none h-24"
            />
            <ErrorMessage name="reason" component="p" className="text-xs mt-1" />
          </div>

          {/* Date */}
          <div>
            <Field
              type="date"
              name="date"
              min={today}
              className="w-full px-3 py-2 border border-black rounded-md text-sm
                         focus:outline-none focus:ring-1 focus:ring-black"
            />
            <ErrorMessage name="date" component="p" className="text-xs mt-1" />
          </div>

          {/* Appointment Type */}
          <div>
            <Field
              as="select"
              name="appointmentType"
              className="w-full px-3 py-2 border border-black rounded-md text-sm
                         bg-white focus:outline-none focus:ring-1 focus:ring-black"
            >
              <option value="">Select Appointment Type</option>
              {eventTypes.map((type) => (
                <option key={type.uri} value={type.uri}>
                  {type.name} ({type.duration} mins)
                </option>
              ))}
            </Field>
            <ErrorMessage
              name="appointmentType"
              component="p"
              className="text-xs mt-1"
            />
          </div>

          {/* Time Slot */}
          <div>
            <Field
              as="select"
              name="time"
              className="w-full px-3 py-2 border border-black rounded-md text-sm
                         bg-white focus:outline-none focus:ring-1 focus:ring-black"
            >
              <option value="">Select Time Slot</option>
              {slots.map((slot) => {
                const selectedType = eventTypes.find(
                  (t) => t.uri === values.appointmentType
                );
                const duration = selectedType?.duration || 60;

                return (
                  <option key={slot.start_time} value={slot.start_time}>
                    {formatSlotRange(slot.start_time, duration)}
                  </option>
                );
              })}
            </Field>
            <ErrorMessage name="time" component="p" className="text-xs mt-1" />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 border border-black rounded-md
                       bg-black text-white font-medium
                       hover:bg-white hover:text-black transition
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Booking..." : "Confirm Booking"}
          </button>
        </Form>
      )}
    </Formik>
  );
}
