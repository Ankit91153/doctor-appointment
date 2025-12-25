export const formatSlotRange = (startIso: string, duration: number) => {
    const start = new Date(startIso);
    const end = new Date(start.getTime() + duration * 60000); // duration in ms
    const options = { hour: "2-digit", minute: "2-digit" } as const;
  
    const startStr = start.toLocaleTimeString("en-IN", options);
    const endStr = end.toLocaleTimeString("en-IN", options);
  
    return `${startStr} – ${endStr}`;
  };