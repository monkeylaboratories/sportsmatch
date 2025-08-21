import React from 'react';

type Props = React.FormHTMLAttributes<HTMLFormElement> & { children: React.ReactNode };

export default function Form({ children, className, ...rest }: Props) {
  return (
    <form {...rest} className={`${className ?? ''} space-y-4`}>
      {children}
    </form>
  );
}
