import { redirect } from 'next/navigation';

export default function PostJobPage() {
  redirect('/register?type=employer');
}
