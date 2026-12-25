import { Register, type Query } from '../register';
export default function Page({searchParams}:{searchParams:Query}) {
  return <Register view="privacy" searchParams={searchParams}/>;
}
