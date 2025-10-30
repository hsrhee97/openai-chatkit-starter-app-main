import { type NextRequest, NextResponse } from 'next/server';

export const runtime = "edge";

// POST 요청을 처리하는 함수
export async function POST(request: NextRequest) {
  try {
    // 1. 요청 본문(body)을 JSON 형태로 파싱
    const body = await request.json();

    // 2. 받은 데이터를 서버 콘솔에 로그로 출력
    console.log("Received data at /api/preferences:", body);

    // 3. 클라이언트(앱)에게 성공 응답을 보냄
    return NextResponse.json({
      message: "데이터를 성공적으로 받았습니다.",
      receivedData: body,
      healthStyle: body.healthStyle,
      riceTexture: body.riceTexture,
    });

  } catch (error) {
    // JSON 파싱 오류 등 예외 처리
    console.error("Error handling /api/preferences:", error);
    // 에러 발생 시 클라이언트에 에러 메시지 전송
    return NextResponse.json(
        { error: "요청 처리 중 오류가 발생했습니다." },
        { status: 500 } // HTTP 상태 코드 500 (Internal Server Error)
    );
  }
}

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const stylesParam = searchParams.get('preferredStyles');
        const restrictionsParam = searchParams.get('dietaryRestrictions');
        const source = searchParams.get('source');
        console.log("Received GET params:", { stylesParam});
        return NextResponse.json({
        message: "GET 호출 성공",
        suggestedPrompt: stylesParam,
        receivedParams: Object.fromEntries(searchParams.entries()) // 받은 파라미터 확인용
    });
    } catch (error) {
        console.error("Error handling GET /api/preferences:", error);
        return NextResponse.json(
            { error: "요청 처리 중 오류가 발생했습니다." },
            { status: 500 }
        );
    }
}