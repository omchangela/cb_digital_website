import { redirect } from 'next/navigation';

export default function CheckoutSuccessRedirectPage() {
  redirect('/contact');
}
