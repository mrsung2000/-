import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GraduationCap } from "lucide-react"

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center">
                <Link href="/" className="flex items-center space-x-2 mr-6">
                    <GraduationCap className="h-6 w-6" />
                    <span className="font-bold inline-block">학급관리 도우미</span>
                </Link>
                <nav className="flex items-center space-x-6 text-sm font-medium flex-1">
                    <Link
                        href="#features"
                        className="transition-colors hover:text-foreground/80 text-foreground/60"
                    >
                        기능 소개
                    </Link>
                    <Link
                        href="#about"
                        className="transition-colors hover:text-foreground/80 text-foreground/60"
                    >
                        소개
                    </Link>
                    <Link
                        href="#contact"
                        className="transition-colors hover:text-foreground/80 text-foreground/60"
                    >
                        문의하기
                    </Link>
                </nav>
                <div className="flex items-center space-x-4">
                    <Link href="https://github.com" target="_blank" rel="noreferrer">
                        <Button size="sm" variant="outline">
                            GitHub
                        </Button>
                    </Link>
                    <Link href="/login">
                        <Button size="sm">로그인</Button>
                    </Link>
                </div>
            </div>
        </header>
    )
}
