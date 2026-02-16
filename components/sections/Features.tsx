import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Zap, Shield, Smile, Calendar, Users } from "lucide-react"

const features = [
    {
        title: "손쉬운 출석 관리",
        description: "클릭 한 번으로 출석 체크. 자동 통계 기능으로 출결 현황을 한눈에 파악하세요.",
        icon: Calendar,
    },
    {
        title: "학급 경영 도구",
        description: "자리 배치, 청소 당번, 1인 1역 등 학급 운영에 필요한 모든 도구를 제공합니다.",
        icon: Users,
    },
    {
        title: "실시간 알림",
        description: "가정통신문, 공지사항을 학부모님께 실시간으로 발송하고 수신 여부를 확인하세요.",
        icon: Zap,
    },
    {
        title: "학생 상담 기록",
        description: "학생별 상담 일지를 체계적으로 관리하고, 필요할 때 언제든 찾아보세요.",
        icon: Smile,
    },
    {
        title: "성적 분석",
        description: "수행평가, 지필평가 점수를 입력하면 자동으로 성취도를 분석해드립니다.",
        icon: CheckCircle,
    },
    {
        title: "철저한 보안",
        description: "학생들의 소중한 개인정보, 암호화되어 안전하게 보호됩니다.",
        icon: Shield,
    },
]

export function Features() {
    return (
        <section id="features" className="container space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-24">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
                <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
                    학급 운영의 모든 것
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    선생님의 업무 효율을 높여주는 다양한 기능을 만나보세요.
                </p>
            </div>
            <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
                {features.map((feature) => (
                    <Card key={feature.title} className="flex flex-col justify-between overflow-hidden border-none shadow-none bg-background/60 hover:bg-background/80 transition-colors">
                        <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                            <div className="p-2 bg-primary/10 rounded-full">
                                <feature.icon className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="text-lg font-bold">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    )
}
