import { useMutation } from "@tanstack/react-query";
import { api, type InsertInquiry } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCreateInquiry() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertInquiry) => {
      const res = await fetch(api.inquiries.create.path, {
        method: api.inquiries.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to send message");
      }

      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Сообщение отправлено! / Message sent!",
        description: "Мы свяжемся с вами в ближайшее время. / We will contact you soon.",
        variant: "default",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Ошибка / Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
