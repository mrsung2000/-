export function About() {
    return (
        <section id="about" className="container py-8 md:py-12 lg:py-24">
            <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
                <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
                    선생님이 만듭니다
                </h2>
                <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                    현직 교사들이 직접 기획하고 개발에 참여하여, <br />
                    학교 현장에 꼭 필요한 기능만을 담았습니다.
                </p>
                <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                    <div className="flex flex-col items-center p-6 bg-muted rounded-lg">
                        <span className="text-4xl font-bold text-primary mb-2">5,000+</span>
                        <span className="text-sm text-muted-foreground">사용 중인 선생님</span>
                    </div>
                    <div className="flex flex-col items-center p-6 bg-muted rounded-lg">
                        <span className="text-4xl font-bold text-primary mb-2">98%</span>
                        <span className="text-sm text-muted-foreground">만족도</span>
                    </div>
                    <div className="flex flex-col items-center p-6 bg-muted rounded-lg">
                        <span className="text-4xl font-bold text-primary mb-2">24/7</span>
                        <span className="text-sm text-muted-foreground">고객 지원</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
