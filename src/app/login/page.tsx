import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "./LoginForm";
import { isCompanySite } from "@/lib/site-access";
export default function LoginPage() {
  const company = isCompanySite();
  return <AuthShell title="登录 Medbot AI 社区"
    description={company ? "已获管理员批准的公司员工可登录查看项目和社区内容。" : "公网入口仅供指定账号使用。员工请通过公司局域网登录或申请账号。"}
    footer={company && <Link href="/register">申请企业账号</Link>}>
    <LoginForm showInitialPasswordHelp={company}/>
  </AuthShell>;
}
