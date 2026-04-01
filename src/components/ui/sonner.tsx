import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      position="bottom-right"
      className="toaster group"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "smartgrow-sonner-toast",
          title: "smartgrow-sonner-title",
          description: "smartgrow-sonner-description",
          success: "smartgrow-sonner-success",
          error: "smartgrow-sonner-error",
          warning: "smartgrow-sonner-warning",
          info: "smartgrow-sonner-info",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };