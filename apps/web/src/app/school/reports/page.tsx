import { Register, type Query } from '../governance/register';
export default function Page({searchParams}:{searchParams:Query}) {
  return <Register view="reports" searchParams={searchParams}/>;
}
