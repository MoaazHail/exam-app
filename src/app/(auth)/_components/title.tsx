import { cn } from '@/shared/lib/utils/tailwind-cn';

type TitlePros = {
  label: string;
  description?: string;
  children?: React.ReactNode;
  isSecondTitle?: boolean;
  className?: string;
};
export default function Title({ label, className, description, children, isSecondTitle }: TitlePros) {
  if (description) {
    return (
      <div className={cn('mb-10', className)}>
        {isSecondTitle ? 
          <h2 className="capitalize font-inter font-semibold text-blue-600 text-xl">{label}</h2> :
          
          <h1 className="capitalize font-inter font-bold text-3xl">{label}</h1>
         }
        {
          description && <p className="text-gray-400 my-2">{description}</p>
        }
        {children}
      </div>
    );
  }
  return <h1 className={cn('capitalize font-inter font-bold text-3xl pb-10', className)}>{label}</h1>;
}
