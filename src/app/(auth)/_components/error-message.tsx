
type ErrorMessageProps = {
  message: string;
};
function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <p role="alert" className="w-full capitalize text-center rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
      {message}
    </p>
  )
}

export default ErrorMessage