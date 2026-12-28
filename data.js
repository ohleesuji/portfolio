// 웹과 발표 자료의 공통 프로젝트 내용 및 수치를 함께 관리합니다.
const PORTFOLIO = {
  "companies": [
    {
      "key": "kakao",
      "name": "카카오",
      "role": "AI Product Manager",
      "startDate": "2025-12-01",
      "endDate": null,
      "start": 9,
      "end": 10,
      "intro": "AI 대화분석 에이전트 기획 및 고도화 / AI 개인화 메모리 서비스 기획 및 출시",
      "entryId": "case-9"
    },
    {
      "key": "samsung",
      "name": "삼성증권",
      "role": "모니모 서비스 기획·운영",
      "startDate": "2025-02-01",
      "endDate": "2025-11-14",
      "start": 11,
      "end": 11,
      "intro": "모니모 증권 대출 서비스 이관 및 UX 개선 / 대출 가능 금액·담보 비율 안내와 상태별 연장·상환 경로 설계",
      "rank": "수석"
    },
    {
      "key": "toss",
      "name": "토스",
      "role": "대출·보험 Product Owner",
      "startDate": "2021-03-29",
      "endDate": "2024-11-26",
      "start": 12,
      "end": 22,
      "intro": "대출 플랫폼 성장 전략 및 서비스 고도화 / 대출 매출 1년간 28배 성장, 서비스 진입 대비 대출·상담 신청 완료율 8배 / 주택담보대출 중개 규제 특례 기획",
      "entryId": "toss-loans"
    },
    {
      "key": "nhn",
      "name": "NHN DATA",
      "role": "광고 플랫폼 Product Manager",
      "startDate": "2017-12-01",
      "endDate": "2021-03-31",
      "start": 23,
      "end": 28,
      "intro": "광고 플랫폼 수익성 및 운영 효율 개선 / 국내외 플랫폼 31곳 연동 및 광고 상품 출시",
      "rank": "대리"
    },
    {
      "key": "socialup",
      "name": "소셜업",
      "role": "SNS 광고 오픈마켓 서비스 기획·사업 총괄",
      "startDate": "2014-08-01",
      "endDate": "2017-09-19",
      "start": 29,
      "end": 29,
      "intro": "인플루언서 마케팅 플랫폼 신규 사업 기획 / 광고주 인터뷰 기반 시장 검증, SNS 광고 거래 서비스 출시 및 투자 유치",
      "rank": "대표 (창업)"
    }
  ],
  "cases": [
    {
      "id": "case-5",
      "page": 5,
      "company": "kakao",
      "title": "AI 대화분석 에이전트 기획 및 고도화",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "카카오톡 대화 속 일정·기록을 찾아 답하는 에이전트 기획 및 고도화"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "과거 기록이 어느 채팅방에 있는지 모르는 경우에도 방과 기간을 직접 선택해야 하는 초기 진입 부담",
            "질문에 맞는 기간과 채팅방 범위 제안을 통한 분석 설정 부담 완화"
          ]
        },
        {
          "title": "주요 기획 및 개선 업무",
          "items": [
            "채팅방·기간 선택부터 동의·분석·답변까지 초기 흐름 설계 및 원문 삭제·실패 후 재시도 정책 수립",
            "특정 상대가 없는 질문에 대한 최근 분석 기간 추천과 ‘바로 확인하기’ 경로 설계",
            "전체 조회가 필요한 질문에 한해 초기 채팅방 수 제한 해제 및 제안 기간 내 분석 가능한 채팅방 조회 정책 설계",
            "특정 상대를 묻거나 추천 범위를 바꾸는 경우, 관련 채팅방·기간의 직접 선택 기준 마련"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "대화에서 약속과 기록을 찾거나 내용을 요약하는 에이전트 출시"
          ],
          "outcomePairs": [
            {
              "work": "대화분석 이용 과정 개선",
              "result": "사용자 요청 기반 분석 기간 추천, ‘바로 확인하기’ 경로 설계 및 채팅방·기간 선택 단계 간소화.",
              "metrics": [
                {
                  "label": "분석 요청 대비 답변 전달률",
                  "value": "45% → 70%",
                  "basis": "전체 분석 요청 중 답변이 전달된 비율",
                  "source": "제품 전환",
                  "work": "기간 추천 및 채팅방 선택 간소화"
                },
                {
                  "label": "분석 준비 완료율",
                  "value": "48% → 71%",
                  "basis": "전체 분석 요청 중 채팅방·기간 조건이 설정된 비율",
                  "source": "제품 전환",
                  "work": "분석 조건 추천 및 설정 개선"
                }
              ]
            },
            {
              "work": "전체 채팅방 조회 및 대화 범위 확대",
              "result": "전체 채팅방 조회 및 초기 방 수 제한 해제 정책 기획, 최근 조회 기간·메시지 업로드 기준 설계.",
              "metrics": [
                {
                  "label": "요청당 평균 업로드 채팅방 수",
                  "value": "약 4배",
                  "basis": "요청 한 건에 업로드된 채팅방 수의 평균",
                  "source": "사용자 이용 범위",
                  "work": "전체 채팅방 조회 및 선택 제한 해제"
                },
                {
                  "label": "요청당 평균 업로드 메시지 수",
                  "value": "약 2배",
                  "basis": "동일 이용자 집단의 요청당 업로드 메시지 수 평균",
                  "source": "사용자 이용 범위",
                  "work": "조회 범위 및 메시지 업로드 기준 설계"
                }
              ]
            }
          ],
          "notes": [
            "이용·조건 설정 완료율: 2026년 6월 대비 12월. 요청 생성 후 동일한 24시간 관찰 기준",
            "분석 준비 완료: 추천으로 채팅방·기간 조건이 자동 설정된 요청도 포함 가능",
            "요청당 업로드량: 2026년 8월 대비 12월. 실제 AI 분석 완료 분량과 별도 집계",
            "12월은 관찰 가능한 요청 기준의 부분 집계",
            "운영 기간별 서비스 지표 비교 기준. 개선 과제별 단독 인과 효과는 별도 검증 필요"
          ],
          "relatedLink": {
            "href": "#case-8",
            "label": "AI 답변 품질 평가 및 정확성 개선 사례"
          },
          "observation": "운영 기간별 서비스 지표 비교. 개별 개선 과제의 독립 효과는 미검증"
        },
        {
          "title": "출시 후 운영 지표 분석",
          "items": [
            "분석 요청부터 조건 설정·분석 시작·처리 완료·답변 전달까지 단계별 전환율 비교 및 이탈 집중 구간 분석",
            "요청당 업로드 채팅방·메시지 수의 기간별 비교 및 동일 이용자 집단의 업로드 메시지 수 변화 확인",
            "분석을 시작한 요청의 처리 완료율과 실패 유형 분석. 답변 전달 단계 및 원문 기반 답변 품질 평가와 구분"
          ]
        }
      ],
      "role": "분석 조건 추천, 전체 채팅방 조회, 대화 이용 동의·원문 삭제·실패 복구 정책 기획 및 출시 후 운영 지표 분석",
      "team": "디자인 1명, 클라이언트 2명, BE 2명, 모델 1명, FE 1명",
      "caption": null,
      "originals": [
        {
          "src": "assets/sep23-scope_screen_a.png",
          "label": "추천 기간과 바로 확인하기",
          "caption": "질문에 맞는 조회 기간 추천과 채팅방 직접 선택 경로",
          "wide": false,
          "width": 681,
          "height": 1190,
          "mediaType": "screen",
          "galleryGroup": "g0",
          "groupTitle": "조회 조건 제안과 대화 원문 기반 답변",
          "groupLayout": "comparison",
          "heading": "조회 조건 제안"
        },
        {
          "src": "assets/scope-response-corrected.png",
          "label": "대화에 근거한 응답",
          "caption": "카카오톡 대화에서 찾은 일정으로 답변",
          "wide": false,
          "width": 388,
          "height": 696,
          "mediaType": "screen",
          "galleryGroup": "g0",
          "groupTitle": "조회 조건 제안과 대화 원문 기반 답변",
          "groupLayout": "comparison",
          "heading": "분석 결과"
        }
      ],
      "galleryColumns": 2,
      "teamLabel": "협업 구성",
      "evidenceTitle": "질문에 맞는 조회 기간과 분석 결과",
      "evidenceLink": {
        "href": "#case-6",
        "label": "같은 대화를 더 적은 입력량으로 정리하는 방법 보기"
      },
      "disclaimer": "실제 서비스 화면과 질문 의도별 조회 방식",
      "position": "AI Product Manager",
      "additionalEvidence": {
        "title": "초기 대화 선택 화면",
        "originals": [
          {
            "src": "assets/claude-v4-image.png",
            "label": "분석할 대화 요청",
            "caption": "분석할 대화 요청",
            "wide": false,
            "width": 786,
            "height": 1704,
            "mediaType": "screen",
            "galleryGroup": "g0",
            "groupTitle": "",
            "groupLayout": "comparison"
          },
          {
            "src": "assets/sep23-v4-image2.png",
            "label": "대상 채팅방 선택",
            "caption": "대상 채팅방 선택",
            "wide": false,
            "width": 667,
            "height": 1323,
            "mediaType": "screen",
            "galleryGroup": "g0",
            "groupTitle": "",
            "groupLayout": "comparison"
          },
          {
            "src": "assets/sep23-v4-image3.png",
            "label": "기간 확인·분석 시작",
            "caption": "기간 확인·분석 시작",
            "wide": false,
            "width": 693,
            "height": 1362,
            "mediaType": "screen",
            "galleryGroup": "g0",
            "groupTitle": "",
            "groupLayout": "comparison"
          }
        ],
        "galleryColumns": 3,
        "disclaimer": "피그마·정책서의 초기 시안"
      },
      "anchorAliases": [
        "case-7"
      ],
      "supportingDetails": {
        "title": "초기 제공 범위",
        "rows": [
          {
            "label": "지원 요청",
            "text": "일반적인 대화 질문을 기본으로, 말투·성향 분석 등 공유를 유도하는 요청까지 초기 제공 범위에 포함"
          },
          {
            "label": "초기 범위",
            "text": "조회 기간별 대화량과 모델의 입력 한도를 비교해 최대 4개 채팅방·기본 2주로 설정"
          },
          {
            "label": "질문 예시",
            "text": "예전 일정 찾기, 대화 요약, 답장 추천, 말투와 성향 분석 등 다양한 질문 지원"
          }
        ]
      },
      "emphasis": [],
      "evaluationGuide": {
        "title": "대화분석 요청부터 답변 전달까지",
        "rows": [
          {
            "label": "출시 초기",
            "text": "질문 → 채팅방과 기간 직접 선택·동의 → AI 분석 → 답변 전달"
          },
          {
            "label": "개선",
            "text": "질문 → 추천받은 기간과 채팅방 확인·동의 → AI 분석 → 답변 전달"
          }
        ],
        "note": "특정 상대 조회 시 관련 채팅방 직접 선택"
      }
    },
    {
      "id": "case-6",
      "page": 6,
      "company": "kakao",
      "title": "LLM 입력 최적화 및 장문 대화 분석 설계",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "동일 AI 모델에서 분석 가능한 대화 분량 확대를 위한 입력 데이터 구조 및 장문 대화 처리 방식 설계"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "모델이 한 번에 읽고 답할 수 있는 텍스트 용량 한계로 장문 대화 전체를 단일 호출로 분석하기 어려움",
            "모델 교체 없이 분석에 활용할 수 있는 대화 분량 확대"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "LLM 입력 형식 비교 및 간결한 형식 선정: 날짜·시간·발신자·내용은 유지하고 메시지마다 반복되는 항목 이름 축소",
            "채팅방별 분석 용량 우선 배분 및 잔여 용량의 대화량 상위 채팅방 추가 배정",
            "장문 대화 분할 기준 수립 및 최대 3개 구간의 동시 분석 방식 설계",
            "구간별 근거를 시간순으로 합쳐 한 답변으로 제공하는 결과 통합 방식 설계"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [],
          "notes": [
            "토큰: 모델의 텍스트 처리 단위. 같은 대화의 형식별 예상 입력량 비교",
            "메시지 8만 개: 클라이언트 업로드 상한. 실제 처리 완료 분량 및 화면의 조회 기간과 별도 산정",
            "12월은 관찰 가능한 요청 기준의 부분 집계",
            "운영 기간별 서비스 지표 비교 기준. 개선 과제별 단독 인과 효과는 별도 검증 필요",
            "예상 입력 토큰은 동일 샘플의 형식 비교 결과. 실제 운영 비용은 호출량·출력량·모델 단가를 포함해 별도 집계"
          ],
          "outcomePairs": [
            {
              "work": "입력 구조 최적화",
              "result": "LLM 입력 형식 비교·선정, 반복 항목 축소 및 채팅방별 분석 용량 배분. 동일 모델에서 활용 가능한 대화 분량 확대 설계",
              "metrics": [
                {
                  "label": "예상 입력 토큰",
                  "value": "약 60% 절감",
                  "basis": "동일 대화 샘플 기준 약 17,000 → 6,900토큰",
                  "source": "기술 실험",
                  "work": "LLM 입력 형식 비교와 반복 항목 축소"
                }
              ]
            },
            {
              "work": "장문 대화의 처리 구조 설계",
              "result": "대화 분할 기준 수립, 최대 3개 구간 동시 분석 및 구간별 결과 통합 방식 설계. 출시 후 처리 완료율·실패 유형을 검토해 운영 안정성 점검",
              "metrics": [
                {
                  "label": "분석 시작 후 처리 완료율",
                  "value": "95%대 → 99% 이상",
                  "basis": "2026년 6월 대비 12월. 실제 분석을 시작한 요청 중 처리를 마친 비율",
                  "source": "운영 안정성",
                  "work": "장문 대화 분할·병렬 분석 및 결과 통합 설계"
                }
              ]
            }
          ],
          "observation": "토큰 절감은 샘플 비교 실험. 처리 완료율은 운영 기간별 관측값"
        }
      ],
      "role": "입력 형식 및 용량 배분 기준 선정, 동시 분석 범위와 답변 통합 정책 설계",
      "team": "BE 2명, 모델 1명",
      "caption": null,
      "originals": [
        {
          "src": "assets/hierarchy-format-comparison.svg?v=20261124-token-comparison",
          "label": "반복 항목을 줄인 대화 입력 형식",
          "width": 1200,
          "height": 408,
          "wide": true,
          "caption": "가상 대화 기준 입력 형식 비교: 날짜·화자·내용 유지 및 반복 항목 이름 축소",
          "mediaType": "diagram"
        },
        {
          "src": "assets/hierarchy-chunk-flow.svg?v=20261124-agent-design",
          "label": "긴 대화를 나누고 동시에 읽어 한 답변으로 정리",
          "wide": true,
          "width": 1200,
          "height": 278,
          "caption": "장문 대화 분할 → 최대 3개 구간 병렬 분석 → 시간순 결과 통합 → 답변",
          "mediaType": "diagram"
        }
      ],
      "galleryColumns": 1,
      "teamLabel": "협업 구성",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "position": "AI Product Manager",
      "anchorAliases": [
        "case-token-budget"
      ],
      "evidenceNote": "구간 분량 산정 기준: 모델의 전체 입출력 용량. 동시 분석 상한: 최대 3개 구간, 잔여 구간 순차 분석",
      "emphasis": [
        "약 60%",
        "8만 개",
        "17,000",
        "6,900"
      ],
      "supportingDetails": {
        "title": "설계와 검증의 상세 근거",
        "rows": [
          {
            "label": "통합 예시",
            "text": "약속 장소 변경 예시: 강남에서 홍대로 변경 시 최종 장소인 홍대 반영"
          }
        ]
      },
      "evidenceTitle": "같은 대화의 입력 형식과 긴 대화 처리 방식"
    },
    {
      "id": "case-8",
      "page": 8,
      "company": "kakao",
      "title": "AI 답변 품질 평가 및 정확성 개선",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "카카오톡 대화 원문을 기준으로 답변의 사실 일치 여부를 검증하고 서비스 적용 조합 선정"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "처음 정한 장소를 최종 약속으로 답하거나 전달자를 실제 행동 주체로 잘못 판단하는 오류 확인"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "질문의 기간·대상 단서를 바탕으로 대화 조회 우선순위 정의",
            "마지막으로 확정한 약속과 실제 행동 주체를 확인하도록 답변 지시(프롬프트) 개선",
            "평가 질문 및 채점 기준 직접 설계, 동일 질문 기반 모델·프롬프트 조합 반복 비교",
            "내용 점수, 통과율, 생성 실패 여부, 응답 시간을 비교해 서비스 적용 조합 선정"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "정답 기준이 명확한 일부 정보 추출 문항과 일부 요약 문항에서 통과율 각각 92%",
            "내용 오류와 답변 생성 실패를 구분해 후속 개선 과제 선정"
          ],
          "outcomePairs": [
            {
              "work": "모델·프롬프트 비교 평가 및 오류 유형별 개선",
              "result": "대화 원문 기반 평가 기준 수립, 동일 질문 반복 비교 및 서비스 적용 조합 선정",
              "metrics": [
                {
                  "label": "사실 확인 평가 점수",
                  "value": "86% → 96%",
                  "basis": "평가 문항에서 생성된 답변을 대화 원문과 대조해 채점한 평균",
                  "source": "품질 평가",
                  "work": "대화 원문 기반 답변 평가 기준 수립 및 오류 유형별 개선"
                },
                {
                  "label": "모델·프롬프트 조합 반복 평가",
                  "value": "525회",
                  "basis": "평가 질문 21개 × 조합 5개 × 5회 반복",
                  "source": "품질 평가",
                  "work": "모델·프롬프트 조합 비교 및 서비스 적용 조합 선정"
                }
              ]
            }
          ]
        }
      ],
      "role": "대화 조회 정책 및 채점 기준 수립, 오류 유형별 프롬프트 개선 및 적용 조합 선정",
      "team": "모델 1명",
      "caption": null,
      "originals": [],
      "galleryColumns": 1,
      "teamLabel": "협업 구성",
      "evidenceTitle": "같은 질문으로 비교한 모델·프롬프트 평가 결과",
      "position": "AI Product Manager",
      "evaluationGuide": {
        "title": "사실 확인 점수와 통과율 기준",
        "rows": [
          {
            "label": "비교 규모",
            "text": "평가 질문 21개 × 모델·답변 지시 조합 5개 × 각 5회 반복"
          },
          {
            "label": "채점 예시",
            "text": "약속 장소가 강남에서 홍대로 변경된 경우 최종 장소인 홍대 답변 여부 확인"
          },
          {
            "label": "사실 점수",
            "text": "생성된 사실 확인 답변을 대화 원문과 대조해 0~1점으로 채점한 평균"
          },
          {
            "label": "통과율",
            "text": "통과 기준: 0.75점 이상. 답변 생성 실패는 전체 통과율 산정 시 미통과 반영"
          }
        ]
      },
      "emphasis": [
        "86% → 96%",
        "525회",
        "92%"
      ],
      "evaluationSteps": [
        "같은 질문으로 모델·프롬프트 조합 반복 실행",
        "원문과 답변을 대조해 내용 오류와 생성 실패를 구분",
        "점수와 응답 시간을 함께 비교해 적용 조합 선정"
      ]
    },
    {
      "id": "case-agent-quality",
      "company": "kakao",
      "position": "AI Product Manager",
      "title": "AI 메모리 저장·수정 정책 및 품질 개선",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "개인화 메모리의 저장·수정·삭제 과정에서 확인된 오류를 유형별로 분석하고 판단 기준 개선"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "사용자가 말한 필수 조건 누락 및 LLM 제안을 사용자의 선택으로 잘못 저장하는 오류 확인",
            "사용자 발언과 기존 메모리를 근거로 정확한 저장·수정 기준 마련"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "저장 오류의 원인별 분류 및 발생 빈도·영향을 기준으로 수정 순서 결정",
            "저장 전 기존 메모리와 사용자 발언을 대조하도록 프롬프트 보완",
            "필수 조건이 빠지면 저장 문장을 다시 작성하도록 판단 순서와 예시 추가",
            "도구 실행 및 저장 결과를 사용자 요청과 대조하고 전체 재평가로 기존 정답 유지 여부 확인"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "필수 조건 누락의 저장 전 확인 절차 마련",
            "저장이 차단된 대화 원문과 점수를 분석해 민감정보 차단 기준 조정안 제안"
          ],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "메모리 저장·수정 평가 최고 평균",
                  "value": "94.6%",
                  "basis": "222개 시나리오 반복 평가",
                  "work": "저장·수정 정책과 프롬프트 검증 절차 개선"
                }
              ]
            }
          ]
        }
      ],
      "role": "저장 오류 분류와 수정 우선순위 결정, 저장 전 판단 규칙 및 재평가 기준 수립",
      "team": "모델 1명",
      "originals": [],
      "galleryColumns": 1,
      "evidenceTitle": "저장 오류 유형 및 프롬프트 검증 절차",
      "supportingDetails": {
        "title": "저장·수정·삭제 평가의 채점과 추가 검증",
        "rows": [
          {
            "label": "평가 범위",
            "text": "취향·계획을 다음 답변에 활용할 수 있도록 필요한 정보가 정확히 기록되는지 확인"
          },
          {
            "label": "수정·삭제 검증",
            "text": "여행 날짜만 바꾸면 기존 예산이 남는지, 회사 이름만 지우면 기존 위치가 남는지 확인"
          },
          {
            "label": "채점",
            "text": "기대 동작 1점, 일부 충족 0.5점, 오류 0점"
          },
          {
            "label": "94.6%",
            "text": "저장·수정 시나리오를 반복 평가한 최고 평균 점수"
          },
          {
            "label": "추가 동작 검증",
            "text": "별도 시나리오 평가에서 변경 전후의 저장과 갱신 결과를 비교"
          },
          {
            "label": "차단 검토",
            "text": "저장 차단 원문과 민감정보 판정 점수 대조를 통한 과잉 차단·누락 위험 검토"
          }
        ]
      },
      "planningEvidence": {
        "distributionTitle": "평가에서 자주 발견한 저장 오류",
        "distributionNote": "개선 전 저장·수정 평가에서 확인한 주요 오류",
        "distributionHeaders": [
          "번호",
          "오류 유형",
          "발생 조건"
        ],
        "distribution": [
          [
            "1",
            "확인된 새 조건·상태 누락",
            "사용자가 직접 말한 필수 조건의 저장 누락"
          ],
          [
            "2",
            "LLM 응답을 사용자 정보로 저장",
            "LLM의 제안 후보를 사용자 선택으로 오인해 저장"
          ]
        ],
        "caseTitle": "주방 매트 사례: 사용자 요청과 저장할 내용",
        "caseHeaders": [
          "구분",
          "내용"
        ],
        "caseRows": [
          [
            "사용자가 한 말",
            "“주방 매트 계속 보고 있어. 미끄럼 방지는 꼭 있어야 하고, 잔무늬면 좋지만 다른 디자인도 보여줘.”"
          ],
          [
            "메모리에 남길 내용",
            "주방 매트 탐색 중 / 미끄럼 방지 필수\n잔무늬 선호 / 다른 디자인도 고려"
          ]
        ],
        "promptTitle": "프롬프트에 추가한 확인 순서",
        "promptHeaders": [
          "확인 단계",
          "모델이 확인하는 내용"
        ],
        "promptRows": [
          [
            "1. 기존 메모리 조회",
            "주방 매트 관련 기존 기록과 유지할 정보 확인"
          ],
          [
            "2. 사용자 말 확인",
            "‘꼭 있어야’→미끄럼 방지는 필수\n‘잔무늬면 좋지만’→잔무늬는 선호, 다른 디자인도 고려"
          ],
          [
            "3. 저장 문장 점검",
            "저장할 문장에 미끄럼 방지 필수가 있는지 확인\n빠졌으면 문장을 다시 작성하고 잔무늬는 선호로 유지"
          ],
          [
            "4. 실행 결과 대조",
            "저장 도구가 실행됐는지와 실제로 남은 기록 확인"
          ]
        ],
        "goal": "주방 매트를 알아보는 중. 미끄럼 방지는 필수이며, 잔무늬를 선호하지만 다른 디자인도 고려함",
        "goalNote": "저장 목표는 평가에서 기대한 결과"
      },
      "teamLabel": "협업 구성",
      "emphasis": [
        "94.6%",
        "222개"
      ]
    },
    {
      "id": "case-9",
      "page": 9,
      "company": "kakao",
      "title": "AI 개인화 메모리 서비스 기획 및 출시",
      "image": "assets/evidence-hd-09.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "사용자가 이전에 알려준 취향과 계획을 이후 답변에 활용하는 개인화 기능 기획·출시"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "새 대화마다 동일한 취향과 계획을 다시 설명해야 하는 부담"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "자동기억: 새 취향이나 조건 중 이후 답변에 활용할 정보의 선별·저장 기준 수립",
            "직접 요청: “기억해줘”, “바꿔줘”, “지워줘”의 대상과 범위 확인. 수정 시 유지할 기존 정보도 함께 확인",
            "적용 범위 구분: 음식 취향은 이후 추천에 활용하고 여행 기간은 해당 일정에만 적용",
            "새 사용자 발언에서 저장 근거를 확인하고 앞 대화는 생략된 대상과 정보 주체의 확인에 활용",
            "여러 대화에서 반복된 관심도 확정 근거가 더 필요한 경우 저장 후보로 관리",
            "저장 정보 확인·끄기 기능과 민감정보 처리·삭제 정보 재저장 제한 기준 설계"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "개인화 메모리 출시 및 자동 저장, 저장 정보 확인·수정·삭제 기능 제공"
          ]
        }
      ],
      "role": "자동 저장 판단 기준, 메모리 관리 화면과 민감정보·재저장 제한 정책 설계",
      "team": "디자인 1명, BE 2명, 모델 1명, FE 1명",
      "caption": null,
      "originals": [
        {
          "src": "assets/memory-capture-example.svg?v=20261124-evidence",
          "label": "취향과 여행 조건을 구분해 메모리로 저장하고 다음 추천에 반영하는 예시",
          "wide": true,
          "width": 1200,
          "height": 345,
          "mediaType": "diagram",
          "galleryGroup": "g0",
          "groupTitle": "취향·계획 저장과 답변 활용",
          "groupLayout": "single"
        },
        {
          "src": "assets/final-ppt-9-mem_consent.png",
          "label": "첫 사용 안내",
          "caption": "첫 사용 때 저장 기능과 동작 안내",
          "wide": false,
          "width": 512,
          "height": 1054,
          "mediaType": "screen",
          "galleryGroup": "g1",
          "groupTitle": "첫 사용부터 저장 내용 확인까지",
          "groupLayout": "comparison"
        },
        {
          "src": "assets/final-ppt-9-mem_setting.png",
          "label": "켜기·끄기·삭제",
          "caption": "설정에서 메모리 저장 여부와 삭제 경로 제공",
          "wide": false,
          "width": 516,
          "height": 1044,
          "mediaType": "screen",
          "galleryGroup": "g1",
          "groupTitle": "첫 사용부터 저장 내용 확인까지",
          "groupLayout": "comparison"
        },
        {
          "src": "assets/final-ppt-9-mem_summary.png",
          "label": "저장된 메모리 요약",
          "caption": "저장된 항목 확인과 직접 관리",
          "wide": false,
          "width": 508,
          "height": 954,
          "mediaType": "screen",
          "galleryGroup": "g1",
          "groupTitle": "첫 사용부터 저장 내용 확인까지",
          "groupLayout": "comparison"
        },
        {
          "src": "assets/memory-planning-flow.svg?v=20261107-readable-originals",
          "label": "개인화 메모리의 저장·관리 흐름",
          "caption": "새 정보 선별부터 사용자 요청에 따른 수정·삭제까지의 처리 기준",
          "width": 1200,
          "height": 1160,
          "wide": true,
          "mediaType": "diagram",
          "previewWidth": 500
        }
      ],
      "galleryColumns": 3,
      "teamLabel": "협업 구성",
      "evidenceTitle": "메모리가 생성되어 추천에 반영되는 예시와 관리 화면",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "position": "AI Product Manager",
      "supportingDetails": {
        "title": "저장한 메모리의 답변 활용 예시",
        "rows": [
          {
            "label": "여행 코스 추천",
            "text": "동네 산책과 현지 맛집을 선호한다고 알려주면, 다음 여행 질문에서 산책하기 좋은 동네와 식당을 중심으로 일정 추천"
          },
          {
            "label": "장소 추천",
            "text": "이전에 알려준 음식 취향과 동행 조건을 참고해 상황에 맞는 식당 추천"
          },
          {
            "label": "쇼핑",
            "text": "앞서 살펴본 선물 후보와 가격대를 바탕으로 다음 대화에서 비교 이어가기"
          }
        ]
      },
      "emphasis": []
    },
    {
      "id": "case-memory-verticals",
      "company": "kakao",
      "title": "AI 에이전트 간 개인화 정보 연동 설계",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "장소 추천과 쇼핑 등 여러 AI 에이전트에서 공통으로 활용할 개인화 정보의 전달 방식 설계"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "에이전트 전환 시 취향이나 검색 조건을 다시 설명해야 하는 문제",
            "장소·쇼핑 등 여러 에이전트가 최신 메모리를 이어 쓸 수 있는 기준 마련"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "질문 접수 시 해당 에이전트로 최신 메모리를 전달하는 연동 방식 설계",
            "장소 추천의 음식 취향과 동행 조건 활용 예시 작성",
            "쇼핑에서 선물 후보와 가격대 비교를 이어가는 예시 작성",
            "답변 참고와 저장 내용 수정·삭제의 구분을 연동 가이드에 명시"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "여러 에이전트에 공통 메모리를 전달하는 연동 방식 확정",
            "장소·쇼핑·선톡·사주 이용 예시 및 서비스별 연동 가이드 마련"
          ]
        }
      ],
      "role": "에이전트별 메모리 전달 시점과 정보 범위 정의 및 연동 가이드 작성",
      "team": "기획 1명",
      "originals": [
        {
          "src": "assets/hierarchy-memory-verticals.svg?v=20261118-verified-copy",
          "label": "공통 메모리와 서비스별 활용 예시",
          "caption": "장소·쇼핑·선톡·사주에서 메모리를 활용할 수 있는 정보와 답변 예시",
          "wide": true,
          "width": 1200,
          "height": 1060,
          "mediaType": "diagram",
          "previewWidth": 535
        }
      ],
      "galleryColumns": 1,
      "evidenceTitle": "공통 메모리 전달 방식과 서비스별 활용 예시",
      "teamLabel": "협업 구성",
      "emphasis": [
        "4개 영역"
      ],
      "layout": "comparison"
    },
    {
      "id": "case-10",
      "page": 10,
      "company": "kakao",
      "title": "AI 대화 기반 공유 콘텐츠 기획",
      "image": "assets/evidence-hd-10.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "카카오톡 대화를 분석해 채팅방에 공유할 수 있는 콘텐츠 7종 기획"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "과거 기록 조회 중심의 기능 구성으로 공유용 콘텐츠 부족"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "서버와 모델 변경 없이 톡 나이·성향 분석·톡방 시상식 등 7종의 프롬프트와 출력 형식 직접 구현",
            "톡방 시상식의 수상자 선정 이유를 해당 대화 근거와 함께 표시",
            "성향 분석에서 관계를 단정하거나 갈등을 유발할 수 있는 표현 제한",
            "출시 후 콘텐츠별 클릭률과 공유율 비교"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "콘텐츠 7종 중 최고 공유율",
                  "value": "25.52%",
                  "basis": "톡방 시상식 응답 수 대비 공유 수"
                },
                {
                  "label": "다른 에이전트 평균 대비",
                  "value": "약 7.5배",
                  "basis": "비교 대상 평균 공유율 3.4%"
                },
                {
                  "label": "성향 분석 추천 클릭률",
                  "value": "14.7%",
                  "basis": "추천 문구 노출 수 대비 클릭 수"
                }
              ]
            }
          ]
        }
      ],
      "role": "콘텐츠 7종의 질문·프롬프트 작성, 응답 형식 직접 구현 및 공유율 분석",
      "team": "모델 1명",
      "caption": null,
      "originals": [
        {
          "src": "assets/sep23-viral_age.png",
          "focusLabel": "응답 요약 확대",
          "focusRegion": [
            0,
            0,
            521,
            232
          ],
          "label": "실제 카나나 응답: 내 톡 나이 봐줘",
          "caption": "대화에서 찾은 말투 특징과 판단 근거 제시",
          "wide": false,
          "width": 521,
          "height": 1291,
          "prompt": "내 톡 나이 봐줘",
          "ctr": "11.6%",
          "share": "15.44%",
          "mediaType": "screen",
          "galleryGroup": "sharing",
          "groupTitle": "",
          "groupLayout": "comparison"
        },
        {
          "src": "assets/sep23-viral_tbti.png",
          "focusLabel": "응답 요약 확대",
          "focusRegion": [
            0,
            0,
            557,
            300
          ],
          "label": "실제 카나나 응답: 톡 대화로 내 성향 분석해줘",
          "caption": "대화 습관과 행동 패턴으로 응답 유형 도출",
          "wide": false,
          "width": 557,
          "height": 1291,
          "prompt": "톡 대화로 내 성향 분석해줘",
          "ctr": "14.7%",
          "share": "11.25%",
          "mediaType": "screen",
          "galleryGroup": "sharing",
          "groupTitle": "",
          "groupLayout": "comparison"
        },
        {
          "src": "assets/sep23-viral_award.png",
          "focusLabel": "응답 요약 확대",
          "focusRegion": [
            0,
            0,
            435,
            365
          ],
          "label": "실제 카나나 응답: 톡방 시상식 해줘",
          "caption": "채팅방 대화를 근거로 부문별 수상자와 선정 이유 제시",
          "wide": false,
          "width": 435,
          "height": 1291,
          "prompt": "톡방 시상식 해줘",
          "ctr": "2.8%",
          "share": "25.52%",
          "mediaType": "screen",
          "galleryGroup": "sharing",
          "groupTitle": "",
          "groupLayout": "comparison"
        }
      ],
      "galleryColumns": 3,
      "responseExamples": true,
      "teamLabel": "협업 구성",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "shareLabel": "공유율",
      "position": "AI Product Manager",
      "evidenceNote": "공유율: 응답 수 대비 공유 수\n비교 기준: 쇼핑·장소·웹검색 등 다른 에이전트 평균 공유율 3.4%\n클릭률: 추천 문구 노출 수 대비 클릭 수",
      "emphasis": [
        "25.52%",
        "7.5배",
        "14.7%"
      ]
    },
    {
      "id": "case-11",
      "page": 11,
      "company": "samsung",
      "title": "모니모 증권 대출 서비스 이관 및 UX 개선",
      "image": "assets/evidence-hd-11.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "모니모 내 증권 대출 이용자의 담보 상태 확인과 연장·상환 동선 개편"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "9개 메뉴에 정보가 분산되어 대출 가능 금액과 담보 상태 확인에 어려움",
            "대출 상태 요약에서 상황에 맞는 연장·상환 업무로 연결"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "9개 메뉴를 대출 상태와 주요 업무 중심으로 재구성",
            "대출 가능 금액과 담보 비율의 정보 배치 및 시각화 설계",
            "만기 임박·담보 부족 등 사용자 상태별 메뉴 노출 기준 정의",
            "상태 안내와 연장·상환 화면 간 이용 흐름 설계"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "대출 상태 중심 메뉴 개편",
                  "value": "9개",
                  "basis": "대출 가능 금액·담보 비율 안내와 상태별 연장·상환 경로 제공"
                }
              ]
            }
          ]
        }
      ],
      "role": "대출 상태 정보의 우선순위와 담보·만기 조건별 메뉴 노출 정책 설계",
      "team": "디자인 1명, 개발 4명, 데이터 분석 1명",
      "caption": null,
      "originals": [
        {
          "src": "assets/sep23-integrated-9-image13.png",
          "label": "개선 전",
          "caption": "대출 가능 금액·담보 비율·만기 연장이 개별 메뉴에 분산",
          "wide": false,
          "width": 739,
          "height": 1608,
          "mediaType": "screen",
          "galleryGroup": "comparison",
          "groupTitle": "",
          "groupLayout": "comparison",
          "heading": "개선 전",
          "previewWidth": 245
        },
        {
          "src": "assets/sep23-integrated-9-image14.png",
          "label": "개선 후",
          "caption": "대출 상태와 담보 충족 현황을 먼저 확인하고 연장·상환으로 이동",
          "wide": false,
          "width": 715,
          "height": 1608,
          "mediaType": "screen",
          "galleryGroup": "comparison",
          "groupTitle": "",
          "groupLayout": "comparison",
          "heading": "개선 후",
          "previewWidth": 245
        }
      ],
      "galleryColumns": 2,
      "teamLabel": "협업 구성",
      "evidenceTitle": "대출 정보 탐색 화면의 개선 전·후",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "emphasis": [
        "9개",
        "2개"
      ],
      "layout": "comparison"
    },
    {
      "id": "case-12",
      "page": 12,
      "company": "toss",
      "title": "보험 상담 서비스 전환 및 매출 개선",
      "image": "assets/evidence-hd-12.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "보험 상담 유입 경로에서 신청까지 이어지는 과정 개선"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "유입 채널과 신청 경로에 따른 보험 상담 신청 전환율 차이",
            "전환율이 낮은 경로 개선을 통한 상담 신청과 매출 확대"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "유입 채널·광고 소재·상담 신청 경로별 전환율 비교",
            "검증 지표 설정 및 채널·소재·신청 경로별 개선 실험 설계",
            "상담 신청 목표 달성률과 매출 기준으로 실험 결과 비교"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "보험 상담 매출",
                  "value": "121% 증가",
                  "basis": "상담 신청 경로 개선 전 대비 · 2024년 8월 기준"
                },
                {
                  "label": "보험 상담 신청 실적",
                  "value": "최대 152%",
                  "basis": "목표 대비 달성률"
                }
              ]
            }
          ]
        }
      ],
      "role": "보험 제품 관리, 상담 신청 전환 분석 및 경로별 실험 설계",
      "team": "디자인 1명, 개발 2명, 데이터 분석 1명",
      "caption": null,
      "originals": [
        {
          "src": "assets/sep23-image1.png",
          "label": "보험 상담 신청 경로 개선 전 대비 매출 121% 증가",
          "caption": "보험 상담 신청 경로 개선 전 대비 매출 121% 증가",
          "wide": true,
          "width": 2012,
          "height": 882,
          "mediaType": "analysis"
        }
      ],
      "galleryColumns": 1,
      "teamLabel": "협업 구성",
      "evidenceTitle": "보험 상담 신청 목표 달성 추이",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "position": "보험 Product Owner",
      "emphasis": [
        "121%",
        "152%"
      ]
    },
    {
      "id": "case-13",
      "page": 13,
      "company": "toss",
      "title": "보험 홈 개인화 및 UX 개편",
      "image": "assets/evidence-hd-13.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "보험 홈 첫 화면의 정보 우선순위와 후속 이동 경로 재설계"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "첫 화면의 광고 노출 비중 대비 낮은 클릭률 확인"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "영역별 클릭률 비교 및 사용자 인터뷰를 통한 보험 홈 방문 목적 확인",
            "가입 보험과 보장 정보 확인 수요에 맞춰 첫 화면 정보 우선순위 변경",
            "가입 내역 확인 후 혜택 이용 또는 상담 신청으로 연결되는 경로 설계",
            "개편 전후 홈 이탈 사용자 수, 혜택 이용 전환율, 상담 신청 전환율 비교"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [],
          "notes": [
            "비교 기준: 홈 개편 전 대비"
          ],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "보험 홈 이탈 사용자 수",
                  "value": "22% 감소",
                  "basis": "홈 개편 전 대비"
                },
                {
                  "label": "혜택 이용 전환율",
                  "value": "38% 증가",
                  "basis": "홈 개편 전 대비"
                },
                {
                  "label": "상담 신청 전환율",
                  "value": "15% 증가",
                  "basis": "홈 개편 전 대비"
                }
              ]
            }
          ]
        }
      ],
      "role": "보험 홈 PO로서 사용자 방문 목적 분석 및 첫 화면 정보 우선순위 결정",
      "team": "디자인 1명, 개발 2명, 데이터 분석 1명",
      "caption": null,
      "originals": [
        {
          "src": "assets/claude-image2.png",
          "focusLabel": "상단 클릭률 비교",
          "focusRegion": [
            4,
            3,
            802,
            386
          ],
          "label": "개편 전 화면의 영역별 클릭률",
          "caption": "광고와 가입 정보를 함께 표시하던 상단 화면. 전체 화면과 영역별 클릭률은 확대에서 확인",
          "wide": false,
          "width": 811,
          "height": 1085,
          "mediaType": "screen",
          "galleryGroup": "g0",
          "groupTitle": "보험 홈의 정보 순서 변경",
          "groupLayout": "comparison",
          "heading": "개선 전 · 보험 홈",
          "viewport": [
            12,
            2,
            484,
            770
          ]
        },
        {
          "src": "assets/claude-image4.png",
          "label": "개편 후 내 보험을 먼저 보여주는 화면",
          "caption": "가입 내역 우선 표시와 보험 찾기 탭 분리",
          "wide": true,
          "width": 2189,
          "height": 1713,
          "mediaType": "screen",
          "galleryGroup": "g0",
          "groupTitle": "보험 홈의 정보 순서 변경",
          "groupLayout": "comparison",
          "heading": "개선 후",
          "views": [
            {
              "viewport": [
                13,
                12,
                1060,
                1688
              ],
              "heading": "개선 후 · 내 보험",
              "caption": "가입 보험과 보험료를 먼저 보여주는 화면"
            },
            {
              "viewport": [
                1121,
                12,
                1059,
                1688
              ],
              "heading": "개선 후 · 보험 찾기",
              "caption": "보험 찾기 목록과 탐색 경로"
            }
          ]
        },
        {
          "src": "assets/claude-image3.png",
          "label": "가입한 보험을 먼저 찾는 사용자 반응",
          "caption": "인터뷰에서 첫 화면에서 찾으려는 가입 내역과 보장 정보 확인",
          "wide": false,
          "width": 1237,
          "height": 1035,
          "mediaType": "analysis",
          "galleryGroup": "g2",
          "groupTitle": "개편 방향을 정한 근거",
          "groupLayout": "single",
          "previewWidth": 530
        }
      ],
      "galleryColumns": 2,
      "teamLabel": "협업 구성",
      "evidenceTitle": "보험 홈 이용 분석과 개선 화면",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "position": "보험 Product Owner",
      "emphasis": [
        "22%",
        "38%",
        "15%"
      ]
    },
    {
      "id": "case-14",
      "page": 14,
      "company": "toss",
      "title": "대출 플랫폼 성장 전략 및 서비스 고도화",
      "image": "assets/evidence-hd-14.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "대출 비교·신청 과정의 이탈 원인 분석을 통한 화면 개선 및 금융사 제휴 확대"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "주택 검색·금리 비교·상담 신청 단계마다 서로 다른 이탈 원인 발생",
            "이탈이 큰 단계부터 개선해 대출·상담 신청 완료율 향상"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "서비스 진입부터 주택 검색·금리 비교·신청·실행까지 단계별 전환율 분석",
            "사용자 인터뷰로 이탈 이유와 필요한 상품 확인, 화면 실험과 금융사 제휴 과제 발굴",
            "문제별 개선 가설·검증 지표 설정 및 이탈 규모와 개발 순서에 따른 우선순위·일정 결정",
            "신청 완료율·매출 모니터링 및 실험·제휴 결과의 후속 과제 반영"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [],
          "notes": [
            "1년은 매출 성장의 비교 기간. 신청 완료율 8배는 서비스 진입을 분모로 한 별도 지표"
          ],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "대출 서비스 매출",
                  "value": "28배",
                  "basis": "개선 전 대비 1년간 성장"
                },
                {
                  "label": "대출·상담 신청 완료율",
                  "value": "8배",
                  "basis": "서비스 진입 기준 · 개선 전 대비"
                }
              ]
            }
          ]
        }
      ],
      "role": "대출 제품의 개선·제휴 과제 우선순위 결정, 실험 및 성과 관리",
      "team": "디자인 1명, 개발 5명, 데이터 분석 1명, 사업개발 3명",
      "caption": null,
      "originals": [
        {
          "src": "assets/sep23-s9_orig1.jpeg",
          "label": "대출 서비스 이용 흐름 분석",
          "caption": "신청 퍼널의 단계별 이탈 비교. 세부 수치 비식별 처리",
          "wide": true,
          "width": 1265,
          "height": 547,
          "mediaType": "analysis",
          "galleryGroup": "g0",
          "groupTitle": "신청 퍼널과 화면 실험",
          "groupLayout": "single"
        },
        {
          "src": "assets/claude-s9_orig0.jpg",
          "label": "A/B 테스트 운영 화면",
          "caption": "A/B 테스트 운영 화면. 신청 흐름의 화면 변경과 결과 확인",
          "wide": false,
          "width": 1023,
          "height": 586,
          "mediaType": "document",
          "galleryGroup": "g0",
          "groupTitle": "신청 퍼널과 화면 실험",
          "groupLayout": "single"
        }
      ],
      "galleryColumns": 2,
      "teamLabel": "협업 구성",
      "evidenceTitle": "이용 흐름 분석과 화면 비교 실험",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "position": "대출 Product Owner",
      "additionalWork": {
        "id": "case-16",
        "page": 16,
        "company": "toss",
        "title": "개발 우선순위·일정·투입 인력 관리",
        "image": "assets/slide-16.png",
        "sections": [
          {
            "title": "문제 의식 및 목표",
            "items": [
              "여러 제품 과제를 병행하는 팀이 같은 우선순위로 움직일 수 있도록, 과제 간 의존성과 가용 인력을 고려한 일정·실행 관리"
            ]
          },
          {
            "title": "주요 업무",
            "items": [
              "개발 순서·가용 인력을 기준으로 과제 우선순위·일정·담당 배정",
              "주간·일일 진행 점검 회의에서 진행·검토·완료 상태와 지연 요인 점검",
              "일정 변경과 병렬 수행할 작업 범위를 팀에 공유"
            ]
          },
          {
            "title": "결과/성과",
            "items": [
              "팀이 우선순위와 병렬 수행 범위를 공유하도록 정리",
              "과제별 진행 상황과 지연 요인을 확인하는 체계 운영",
              "계획한 일정 내 프로젝트 완료율 개선"
            ]
          }
        ],
        "role": "제품 총괄·프로젝트 진행 관리",
        "team": "디자인, 개발, 데이터 분석, 사업개발",
        "position": "Product Owner",
        "originals": [
          {
            "src": "assets/restored-toss-priority.png",
            "label": "개발 과제의 우선순위와 담당 배정",
            "caption": "개발 과제 우선순위와 담당자 배정",
            "wide": true,
            "width": 886,
            "height": 877,
            "mediaType": "document",
            "galleryGroup": "g0",
            "groupTitle": "우선순위 결정과 진행 관리",
            "groupLayout": "single",
            "previewWidth": 520,
            "heading": "개발 우선순위"
          },
          {
            "src": "assets/restored-toss-progress.png",
            "label": "프로젝트 진행 상황 공유",
            "caption": "담당 과제의 상태와 진행 상황 공유",
            "wide": true,
            "width": 1309,
            "height": 568,
            "mediaType": "document",
            "galleryGroup": "g0",
            "groupTitle": "우선순위 결정과 진행 관리",
            "groupLayout": "single",
            "previewWidth": 700,
            "heading": "프로젝트 진행 현황"
          }
        ],
        "galleryColumns": 1,
        "evidenceTitle": "우선순위·담당 배정과 진행 현황 관리",
        "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
        "emphasis": [],
        "teamLabel": "협업 구성"
      },
      "growthResults": [
        {
          "change": "생활자금도 대출 가능하다는 안내를\n시작 화면에 추가",
          "metric": "대출 용도 인지율",
          "result": "62%→87%"
        },
        {
          "change": "검색 로그로 KB시세 부재 이탈 확인, \n해당 주택을 취급하는 상품 연동",
          "metric": "주택 검색 단계 전환율",
          "result": "개선 전보다 11%p 상승"
        },
        {
          "change": "기존 화면과 시중 금리 비교 화면을\nA/B 테스트해 신청 완료율 비교",
          "metric": "대출·상담 신청 완료율",
          "result": "기존 화면 대비 22% 증가"
        },
        {
          "change": "은행 목록에 1금융권 배지를 추가해\n1금융권 여부를 선택 단계에서 안내",
          "metric": "상담 신청 비중",
          "result": "개선 전 대비 9% 증가"
        },
        {
          "change": "금융사별 요건을 공통 연동 방식(표준 API)으로 연결하고 실제 환경에서 검증",
          "metric": "대출 신청 대비 실행률",
          "result": "개선 전의 6배로 증가"
        }
      ],
      "growthSummary": {
        "title": "개선 전 대비 서비스 성과",
        "items": [
          "진입 대비 대출·상담 신청 완료율 8배",
          "1년간 대출 서비스 매출 28배"
        ]
      },
      "emphasis": [
        "약 1년",
        "8배",
        "28배"
      ]
    },
    {
      "id": "case-15",
      "page": 15,
      "company": "toss",
      "title": "금융사 제휴 확대 및 대출 전환 개선",
      "image": "assets/evidence-hd-15.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "금융사별 상품과 신청 절차의 연동을 통한 대출 선택지 확대 및 실행 단계 개선"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "금융사별 제출 정보·심사·신청 절차의 차이로 신청에서 실행까지 연결하기 어려움",
            "금융사별 차이를 반영한 연동으로 상품 선택과 대출 실행 경로 확대"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "금융사별 상품 정책·신청·실행 절차 비교 및 연동 요구사항 정리",
            "금융사와 주고받을 정보의 공통 규격(표준 API)과 제휴사별 예외 규칙 설계",
            "제휴사 운영·개발 담당자와 정책, 이슈, 연동 일정 및 투입 인력 조율",
            "제품 QA 및 실환경 테스트 결과 확인, 출시 후 운영 이슈 대응"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "금융사 상품·신청 연동",
                  "value": "약 22곳",
                  "basis": "금융사별 상품과 신청 절차 연동"
                },
                {
                  "label": "대출 신청 대비 실행률",
                  "value": "6배",
                  "basis": "개선 전 대비"
                }
              ]
            }
          ]
        }
      ],
      "role": "표준 API 요구사항 및 금융사별 연동 정책 설계, 제휴사 적용 범위 협의",
      "team": "디자인 1명, 개발 5명, 데이터 분석 1명, 사업개발 3명",
      "caption": null,
      "originals": [
        {
          "src": "assets/claude-fig_toss_partner.png",
          "label": "표준 API 기반 금융사 연동 구조",
          "caption": "표준 API 기반 금융사 연동 구조",
          "wide": true,
          "width": 2000,
          "height": 980,
          "mediaType": "diagram",
          "galleryGroup": "g0",
          "groupTitle": "금융사 표준 API 구조",
          "groupLayout": "single"
        },
        {
          "src": "assets/claude-s10_orig0.png",
          "label": "금융사 연동 정책·개발 일정 협의 자료",
          "caption": "금융사와 개발 일정 및 연동 정책을 조율한 협의 자료",
          "wide": false,
          "width": 1747,
          "height": 837,
          "mediaType": "document",
          "galleryGroup": "g1",
          "groupTitle": "실제 연동 정책과 관리 자료",
          "groupLayout": "single",
          "previewWidth": 740,
          "heading": "정책·일정 협의"
        },
        {
          "src": "assets/claude-s10_orig1.jpg",
          "label": "금융사별 API 항목 정의 자료",
          "caption": "금융사별 API 요청·응답 항목 정의와 연동 검토 자료",
          "wide": false,
          "width": 789,
          "height": 671,
          "mediaType": "document",
          "galleryGroup": "g1",
          "groupTitle": "실제 연동 정책과 관리 자료",
          "groupLayout": "single",
          "previewWidth": 630,
          "heading": "API 항목 정의"
        }
      ],
      "galleryColumns": 2,
      "teamLabel": "협업 구성",
      "evidenceTitle": "금융사별 상품·신청 절차를 연결하는 표준 API와 운영 구조",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "position": "대출 Product Owner",
      "emphasis": [
        "22곳",
        "6배"
      ]
    },
    {
      "id": "case-17",
      "page": 17,
      "company": "toss",
      "title": "주택담보대출 대환 서비스 기획 및 출시",
      "image": "assets/evidence-hd-17.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "정부 대환대출 인프라를 활용한 온라인 주택담보대출 갈아타기 서비스 기획·출시"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "기존 대출 조회와 신규 조건 비교, 신청을 개별적으로 진행해야 하는 불편"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "정부 대환대출 인프라·제휴 금융사 요구사항 검토 및 서비스 범위·제공 정책 정의",
            "사용자 인터뷰로 기존 갈아타기 절차의 불편과 필요 정보 확인",
            "기존 대출 조회·새 조건 비교·신청 화면 및 상세 기능 설계",
            "디자인·개발·제휴사와 기능 검토, 출시 및 운영 진행"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "주택담보대출 갈아타기 서비스 출시",
            "기존 대출 조회 → 새 조건 비교 → 신청의 3단계 이용 흐름 제공"
          ]
        }
      ],
      "role": "대환대출 제공 범위 및 정책 수립, 이용 흐름 설계와 출시 협업",
      "team": "디자인 1명, 개발 5명, 데이터 분석 1명, 사업개발 3명",
      "caption": null,
      "originals": [
        {
          "src": "assets/claude-image11.png",
          "label": "주택담보대출 온라인 대환 서비스 출시 화면",
          "caption": "기존 주택담보대출을 조회하고 갈아타기를 시작하는 경로",
          "wide": false,
          "width": 1080,
          "height": 2116,
          "mediaType": "screen",
          "galleryGroup": "g0",
          "groupTitle": "조회 시작부터 비교 결과까지",
          "groupLayout": "comparison",
          "heading": "대환 신청 시작",
          "previewWidth": 260
        },
        {
          "src": "assets/sep23-image12.png",
          "label": "주택담보대출 온라인 대환 서비스 출시 화면",
          "caption": "기존 조건과 새로 제안된 금리를 비교한 뒤 결과 상세로 이동",
          "wide": false,
          "width": 888,
          "height": 1664,
          "mediaType": "screen",
          "galleryGroup": "g0",
          "groupTitle": "조회 시작부터 비교 결과까지",
          "groupLayout": "comparison",
          "heading": "심사 결과",
          "previewWidth": 260
        }
      ],
      "galleryColumns": 2,
      "teamLabel": "협업 구성",
      "evidenceTitle": "주택담보대출 갈아타기 서비스 화면",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "position": "대출 Product Owner",
      "emphasis": [
        "3단계"
      ],
      "layout": "comparison"
    },
    {
      "id": "case-18",
      "page": 18,
      "company": "toss",
      "title": "주택담보대출 중개 서비스 및 규제 특례 기획",
      "image": "assets/toss-recruiter-bidding.png",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "대출 모집인의 온라인 조건 제안과 이용자의 비교·상담을 연결하는 중개 모델 기획"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "모집인별 조건을 별도로 문의해야 하는 불편과 재위탁 제한에 따른 온라인 중개 제약",
            "한 번의 요청으로 모집인별 대출 조건을 비교하고 상담 대상을 선택하는 모델 마련"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "시장과 상담 경로 분석을 통한 반복 문의의 불편 및 온라인 조건 비교 수요 확인",
            "토스 내 모집인 온라인 견적 제안 최초 기획 및 재위탁 특례 신청서 작성",
            "법무·대관·소비자보호 담당자와 특례 적용 범위 및 심사 근거 검토",
            "조건 비교 후 상담 대상 선택 흐름을 심사위원회에서 발표"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "여러 대출 모집인의 온라인 조건 제안이 가능한 규제 특례 확보"
          ],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "혁신금융서비스 지정",
                  "value": "6개월",
                  "basis": "특례 신청부터 금융위원회 지정까지 걸린 기간"
                }
              ]
            }
          ]
        }
      ],
      "role": "모집인 온라인 견적 경쟁 방식 설계, 재위탁 제한 특례 신청서 작성 및 심사위원회 발표",
      "team": "법무 1명, 대관 1명, 금융소비자보호 1명",
      "caption": null,
      "originals": [
        {
          "src": "assets/toss-recruiter-bidding.png",
          "label": "모집인 온라인 견적 제안과 사용자 비교·상담 흐름",
          "caption": "모집인 온라인 견적 제안과 사용자 비교·상담 흐름",
          "wide": true,
          "width": 2000,
          "height": 890,
          "mediaType": "diagram",
          "galleryGroup": "g0",
          "groupTitle": "서비스 구조와 특례 신청",
          "groupLayout": "single"
        },
        {
          "src": "assets/sep23-s13_orig0.png",
          "label": "혁신금융서비스 특례 신청서 발췌",
          "caption": "혁신금융서비스 특례 신청서 발췌",
          "wide": false,
          "width": 990,
          "height": 450,
          "mediaType": "document",
          "galleryGroup": "g0",
          "groupTitle": "서비스 구조와 특례 신청",
          "groupLayout": "single"
        },
        {
          "src": "assets/claude-s13_orig1.jpeg",
          "label": "주택담보대출 시장·사업자 분석",
          "caption": "주택담보대출 시장·사업자 분석",
          "wide": false,
          "width": 611,
          "height": 470,
          "mediaType": "analysis",
          "galleryGroup": "g2",
          "groupTitle": "시장과 사업자 분석",
          "groupLayout": "collection"
        },
        {
          "src": "assets/claude-s13_orig2.jpeg",
          "label": "주택담보대출 온라인 이용 비중 분석",
          "caption": "주택담보대출 온라인 이용 비중 분석",
          "wide": false,
          "width": 599,
          "height": 465,
          "mediaType": "analysis",
          "galleryGroup": "g2",
          "groupTitle": "시장과 사업자 분석",
          "groupLayout": "collection"
        }
      ],
      "galleryColumns": 3,
      "teamLabel": "협업 구성",
      "evidenceTitle": "모집인 온라인 견적 제안과 사용자 비교·상담 흐름",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "position": "대출 Product Owner",
      "evidenceNote": "금융위원회 혁신금융서비스 지정 / 내게 맞는 대출상담사 비교하기 서비스",
      "evidenceLink": {
        "href": "https://sandbox.fintech.or.kr/business/enterprise.do?id=318&lang=ko",
        "label": "금융규제 샌드박스 지정 사례"
      },
      "emphasis": [
        "6개월"
      ]
    },
    {
      "id": "case-19",
      "page": 19,
      "company": "toss",
      "title": "주택담보대출 상품 및 조회 범위 확대",
      "image": "assets/evidence-hd-19.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "주택 시세 미등록과 한도 부족으로 대출 진행이 어려운 고객을 위한 제휴 상품 확대"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "KB시세가 없는 주택은 검색 단계에서 이탈하고 한도 부족 고객은 상담 후 실행을 중단",
            "이탈 원인에 대응하는 취급 금융사와 후순위 상품 확보"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "주택 검색 로그에서 이탈 단계와 시세 정보 유무 분석, 콜센터 상담 원문에서 미실행 사유 분류",
            "주택 검색 이탈률 28%, 이탈자의 KB시세 없는 주택 검색 비중 72%, 대출 미실행 사유 중 한도 부족 34%를 근거로 상품 확대 방향 결정",
            "KB시세 미등록 주택 취급 금융사와 후순위 상품 발굴, 제휴 조건 협의 및 상품 연동 추진",
            "연동 후 주택 검색 단계 전환율과 상품별 매출 비교"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "주택 검색 단계 전환율",
                  "value": "11%p 상승",
                  "basis": "KB시세 미등록 주택 취급 상품 연동 후"
                },
                {
                  "label": "후순위 제휴사 매출 비중",
                  "value": "최대 28%",
                  "basis": "후순위 대출 취급 금융사 3곳 연동 · 담당 서비스 매출 기준"
                }
              ]
            }
          ]
        }
      ],
      "role": "주택 검색·대출 중단 원인 분석 및 제휴 상품 확대 기준 수립",
      "team": "디자인 1명, 개발 5명, 데이터 분석 1명, 사업개발 3명",
      "caption": null,
      "originals": [],
      "galleryColumns": 1,
      "teamLabel": "협업 구성",
      "evidenceTitle": "주택 검색 개선 전후의 단계별 전환",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "position": "대출 Product Owner",
      "parts": [
        {
          "id": "case-19-example",
          "page": 19,
          "company": "toss",
          "title": "주택 검색 이탈 분석 및 전환율 11%p 상승",
          "image": "assets/evidence-hd-19.png?v=20260922-results",
          "sections": [
            {
              "title": "문제 의식 및 목표",
              "items": [
                "주택 검색 로그로 시세 정보가 없는 주택의 대출 수요를 확인하고, 해당 수요를 취급하는 상품 확대"
              ]
            },
            {
              "title": "주요 업무",
              "items": [
                "주택 검색 로그에서 이탈한 주택과 KB시세 유무를 분석하고, 이탈자의 72%가 시세 없는 신축 아파트를 검색한 점 확인",
                "KB시세가 없어도 해당 주택을 취급할 수 있는 금융사를 발굴해 제휴 조건 협의",
                "상품 연동 뒤 주택 검색 단계 전환율을 비교해 개선 효과 확인"
              ]
            },
            {
              "title": "결과/성과",
              "items": [
                "주택 검색 단계 전환율이 개선 전보다 11%p 상승",
                "기존에 수용하지 못한 신축 주택 수요 확보"
              ]
            }
          ],
          "role": "제품 총괄 및 데이터 분석·제휴 기획",
          "team": "디자인 1명, 개발 5명, 데이터 분석 1명, 사업개발 3명",
          "caption": null,
          "originals": [
            {
              "src": "assets/sep23-image16.jpg",
              "label": "주택 검색 이탈 분석 및 전환율 11%p 상승",
              "caption": "주택 검색 이탈 분석 및 전환율 11%p 상승",
              "wide": true,
              "width": 1889,
              "height": 1914,
              "mediaType": "analysis",
              "previewWidth": 520
            }
          ],
          "galleryColumns": 1,
          "teamLabel": "협업 구성",
          "evidenceTitle": "주택 검색 개선 전후의 단계별 전환",
          "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
          "position": "대출 Product Owner",
          "supportingDetails": {
            "title": "검색 이탈 분석 근거",
            "rows": [
              {
                "label": "이탈률",
                "text": "주택 검색 단계 이탈률 28%"
              },
              {
                "label": "검색 대상",
                "text": "이탈 사용자의 72%가 KB시세 없는 신축 아파트 검색"
              }
            ]
          },
          "emphasis": [
            "11%p",
            "28%"
          ],
          "layout": "comparison"
        },
        {
          "id": "case-20",
          "page": 20,
          "company": "toss",
          "title": "후순위 제휴사 매출 비중 최대 28%",
          "image": "assets/evidence-hd-20.png?v=20260922-results",
          "sections": [
            {
              "title": "문제 의식 및 목표",
              "items": [
                "상담 이후 대출 미실행 원인을 분석해 한도 부족 수요를 확인하고, 추가 자금을 지원할 후순위 상품 확대"
              ]
            },
            {
              "title": "주요 업무",
              "items": [
                "제휴사 콜센터 상담 수천 건을 대출 미실행 사유별로 분류하고, 한도 부족이 34%를 차지한 점 확인",
                "당시 담보가치의 최대 90%까지 대출하고 DSR 제약이 없는 후순위 상품을 발굴해 추가 자금 수요 대응",
                "후순위 대출 제휴 금융사 3곳을 연동하고 담당 대출 서비스의 제휴사 매출 비중 확인"
              ]
            },
            {
              "title": "결과/성과",
              "items": [
                "후순위 대출 취급 금융사 3개 연동",
                "담당 대출 서비스 매출에서 후순위 제휴사 비중 최대 28%"
              ]
            }
          ],
          "role": "제품 총괄 및 제휴 상품 기획",
          "team": "디자인 1명, 개발 5명, 데이터 분석 1명, 사업개발 3명",
          "caption": null,
          "originals": [
            {
              "src": "assets/sep23-image17.png",
              "label": "후순위 제휴사 매출 비중 최대 28%",
              "caption": "후순위 제휴사 매출 비중 최대 28%",
              "wide": true,
              "width": 782,
              "height": 1601,
              "mediaType": "screen",
              "previewWidth": 255
            }
          ],
          "galleryColumns": 1,
          "teamLabel": "협업 구성",
          "evidenceTitle": "상담 분석을 바탕으로 확대한 대출 상품",
          "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
          "position": "대출 Product Owner",
          "supportingDetails": {
            "title": "상담 원문 분석 근거",
            "rows": [
              {
                "label": "미실행 사유",
                "text": "대출을 실행하지 않은 사용자의 34%가 한도 부족으로 중단"
              }
            ]
          },
          "emphasis": [
            "11%p",
            "28%"
          ],
          "layout": "comparison"
        }
      ],
      "emphasis": [
        "11%p",
        "28%"
      ]
    },
    {
      "id": "case-21",
      "page": 21,
      "company": "toss",
      "title": "대출 금리 비교 서비스 및 신청 전환 개선",
      "image": "assets/evidence-hd-21.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "대출 조건을 검토할 때 필요한 금리 비교, 금융사 유형, 용도 정보 개선"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "제안 금리의 적정성을 판단할 기준 부족 및 대출 용도·금융사 구분의 어려움",
            "금리와 상품 판단에 필요한 정보를 신청 전 제공"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "기존 화면과 시중 평균 금리 비교 화면의 A/B 테스트로 신청 완료율 비교",
            "신용대출 상환도 가능함을 알리기 위해 ‘대환’ 항목을 ‘생활자금’으로 변경",
            "선택 전 은행 목록에서 1금융권을 확인하도록 배지 표시",
            "주택 구입 외 생활자금 용도 안내를 시작 화면에 배치"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "대출·상담 신청 완료율",
                  "value": "22% 증가",
                  "basis": "시중 평균 금리 비교 화면 A/B 테스트"
                },
                {
                  "label": "상담 신청 비중",
                  "value": "9% 증가",
                  "basis": "1금융권 배지 표시 후"
                },
                {
                  "label": "대출 용도 이해 비율",
                  "value": "62% → 87%",
                  "basis": "신청 시작 화면의 용도 안내 개선 후"
                }
              ]
            }
          ]
        }
      ],
      "role": "금리 비교 기준과 신청 화면 정보 구조 설계, A/B 테스트 및 성과 분석",
      "team": "디자인 1명, 개발 5명, 데이터 분석 1명, 사업개발 3명",
      "caption": null,
      "originals": [],
      "galleryColumns": 1,
      "teamLabel": "협업 구성",
      "evidenceTitle": "금리 비교 정보를 추가한 A/B 테스트 실험안",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "position": "대출 Product Owner",
      "parts": [
        {
          "id": "case-21-example",
          "page": 21,
          "company": "toss",
          "title": "시중 평균 금리 비교 화면으로 대출·상담 신청 완료율 22% 증가",
          "image": "assets/evidence-hd-21.png?v=20260922-results",
          "sections": [
            {
              "title": "문제 의식 및 목표",
              "items": [
                "사용자가 제휴 상품의 금리 수준을 판단할 수 있도록 시장 금리 비교 정보를 제공하고 전환 효과 검증"
              ]
            },
            {
              "title": "주요 업무",
              "items": [
                "공시된 시중 평균 금리를 비교 기준으로 삼아, 상품 금리와 함께 보여주는 화면 설계",
                "기존 화면과 금리 비교 정보를 추가한 화면을 A/B 테스트하고 대출·상담 신청 완료율 비교",
                "실험 결과를 바탕으로 금리 비교 정보 노출 방식 적용"
              ]
            },
            {
              "title": "결과/성과",
              "items": [
                "시중 평균 금리 비교 화면의 대출·상담 신청 완료율이 기존 화면 대비 22% 증가"
              ]
            }
          ],
          "role": "제품 총괄 및 A/B 실험 기획",
          "team": "디자인 1명, 개발 5명, 데이터 분석 1명, 사업개발 3명",
          "caption": null,
          "originals": [
            {
              "src": "assets/sep23-image18.png",
              "label": "시중 평균 금리 비교 정보를 추가한 A/B 테스트 화면",
              "caption": "시중 평균 금리 비교 정보를 추가한 화면 실험. 기존 화면 대비 대출·상담 신청 완료율 22% 증가",
              "wide": true,
              "width": 1734,
              "height": 1648,
              "mediaType": "analysis",
              "previewWidth": 535
            }
          ],
          "galleryColumns": 1,
          "teamLabel": "협업 구성",
          "evidenceTitle": "금리 비교 정보를 추가한 A/B 테스트 실험안",
          "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
          "position": "대출 Product Owner",
          "emphasis": [
            "22%",
            "5%",
            "9%",
            "62%→87%"
          ],
          "layout": "comparison"
        },
        {
          "id": "case-22",
          "page": 22,
          "company": "toss",
          "title": "용어·금융사 정보·대출 용도 안내 개선",
          "image": "assets/evidence-hd-22.png?v=20260922-results",
          "sections": [
            {
              "title": "‘대환’을 ‘생활자금’으로 변경",
              "items": [
                "신용대출 상환에 맞는 선택지를 이해하도록 선택 항목의 용어 변경",
                "생활자금 항목 클릭이 변경 전보다 약 5% 증가"
              ]
            },
            {
              "title": "은행 목록에 1금융권 배지 표시",
              "items": [
                "은행 목록에서 1금융권 여부를 확인할 수 있도록 배지 추가",
                "상담 신청 비중이 표시 전보다 9% 증가"
              ]
            },
            {
              "title": "시작 화면에 생활자금 용도 안내",
              "items": [
                "주택 구입 외에도 생활자금으로 대출을 이용할 수 있음을 안내",
                "대출 용도를 이해한 사용자 비율 62%→87%(차이 25%p)"
              ]
            }
          ],
          "role": "사용자 관점의 금융 용어·정보 안내 개선, 실험 기획",
          "team": "디자인 1명, 개발 5명, 데이터 분석 1명, 사업개발 3명",
          "caption": null,
          "galleryColumns": 3,
          "originals": [
            {
              "src": "assets/sep23-image21.png",
              "label": "대출 목적 안내 개선 전·후",
              "caption": "대출 목적 선택 화면 두 개의 변경 전후. 갈아타기와 생활 안정 자금 선택 안내 비교",
              "wide": false,
              "width": 1606,
              "height": 1416,
              "mediaType": "analysis",
              "previewWidth": 610,
              "heading": "‘대환’을 ‘생활자금’으로 변경"
            },
            {
              "src": "assets/financial-term-image19.png",
              "label": "금융사 정보의 신뢰도 보완",
              "caption": "금융사 정보의 신뢰도 보완",
              "wide": false,
              "width": 1080,
              "height": 2116,
              "mediaType": "screen",
              "previewWidth": 250,
              "heading": "은행 목록에 1금융권 배지 표시",
              "galleryGroup": "loan-guidance",
              "groupLayout": "comparison"
            },
            {
              "src": "assets/financial-term-image20.png",
              "label": "이용 가능한 대출 목적 안내",
              "caption": "이용 가능한 대출 목적 안내",
              "wide": false,
              "width": 1080,
              "height": 2116,
              "mediaType": "screen",
              "previewWidth": 250,
              "heading": "시작 화면에 생활자금 용도 안내",
              "galleryGroup": "loan-guidance",
              "groupLayout": "comparison"
            }
          ],
          "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
          "position": "대출 Product Owner",
          "emphasis": [
            "22%",
            "5%",
            "9%",
            "62%→87%"
          ],
          "teamLabel": "협업 구성"
        }
      ],
      "emphasis": [
        "22%",
        "5%",
        "9%",
        "62%→87%"
      ]
    },
    {
      "id": "case-23",
      "page": 23,
      "company": "nhn",
      "title": "글로벌 광고 플랫폼 제휴 및 사업 확대",
      "image": "assets/claude-fig_nhn_adx.png",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "국내외 매체·광고주 플랫폼 연결을 통한 광고 거래 네트워크 확대"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "플랫폼별 연동 요건과 거래 집계 방식 차이로 정산 검증에 어려움",
            "플랫폼 연결부터 거래·정산까지 공통으로 확인할 기준 마련"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "매체 측 플랫폼(SSP)과 광고주 측 플랫폼(DSP) 발굴 및 제휴·계약 협의",
            "계약·기술 검토 자료 작성 및 파트너별 연동 요건·운영 기준 정의",
            "연동 후 양사 거래 데이터를 대조해 매체 비용 및 정산 금액 검증",
            "거래량·클릭률·비용을 기준으로 연동·운영·정산 이슈 대응"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "국내외 광고 플랫폼 연동",
                  "value": "31곳",
                  "basis": "매체 측 플랫폼(SSP) 16곳 · 광고주 측 플랫폼(DSP) 15곳"
                }
              ]
            }
          ]
        }
      ],
      "role": "파트너 발굴과 계약 협의, 연동 요구사항 및 운영·정산 기준 수립",
      "team": "기획 1명",
      "caption": null,
      "originals": [
        {
          "src": "assets/claude-fig_nhn_adx.png",
          "label": "매체와 광고주를 연결하는 광고 거래 네트워크",
          "caption": "매체와 광고주를 연결하는 광고 거래 네트워크",
          "wide": true,
          "width": 2000,
          "height": 820,
          "mediaType": "diagram"
        },
        {
          "src": "assets/sep23-s19_orig0.jpg",
          "label": "매체와 광고주를 연결하는 광고 거래 네트워크",
          "caption": "매체와 광고주를 연결하는 광고 거래 네트워크",
          "wide": false,
          "width": 976,
          "height": 677,
          "mediaType": "document"
        }
      ],
      "galleryColumns": 2,
      "teamLabel": "협업 구성",
      "evidenceTitle": "매체와 광고주를 연결하는 광고 거래 네트워크",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "emphasis": [
        "16곳",
        "15곳"
      ]
    },
    {
      "id": "case-24",
      "page": 24,
      "company": "nhn",
      "title": "광고 플랫폼 수익성 및 운영 효율 개선",
      "image": "assets/evidence-hd-24.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "부정 매체비 환수와 매체별 광고 운영 기준 조정을 통한 비용 절감 및 수익 개선"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "비정상 요청과 클릭으로 광고 비용 발생, 매체별 수익 편차 확인",
            "부정 지출 환수 및 매체별 수익 기준 개선"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "광고 ID별 일간 요청량과 매체별 클릭률을 바탕으로 이상 트래픽 의심 매체 선별",
            "일 4,320건 초과 요청·클릭률 3% 이상 등 검토 기준과 탐지 근거 정리, 부정 매체비 환수 및 정산 공문 작성",
            "노출 1,000회당 수익(eCPM) 기준을 10~30%씩 조정해 매체별 광고 송출률·매출 비교",
            "기준 적용 후 송출률과 매출을 점검해 매체별 수익 기준 추가 조정"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "연간 비용 절감",
                  "value": "1.2억 원",
                  "basis": "부정 매체비 환수"
                },
                {
                  "label": "앱 매체 월 매출",
                  "value": "최대 30% 증가",
                  "basis": "수익 기준 조정 전 대비"
                }
              ]
            }
          ]
        }
      ],
      "role": "비정상 트래픽 검토·환수 기준 수립, 광고 송출률과 매출을 바탕으로 매체별 운영 기준 조정",
      "team": "기획 1명",
      "caption": null,
      "originals": [
        {
          "src": "assets/sep23-fig_nhn_fraud.png",
          "label": "부정 트래픽 대응 및 매체별 수익 기준 조정",
          "caption": "부정 트래픽 대응 및 매체별 수익 기준 조정",
          "wide": true,
          "width": 2257,
          "height": 846,
          "mediaType": "diagram"
        },
        {
          "src": "assets/claude-s20_orig0.png",
          "label": "부정 트래픽 대응 및 매체별 수익 기준 조정",
          "caption": "부정 트래픽 대응 및 매체별 수익 기준 조정",
          "wide": false,
          "width": 1530,
          "height": 849,
          "mediaType": "analysis"
        }
      ],
      "galleryColumns": 2,
      "teamLabel": "협업 구성",
      "evidenceTitle": "부정 트래픽 대응 및 매체별 수익 기준 조정",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "supportingDetails": {
        "title": "정기 검토에 활용한 탐지 지표",
        "rows": [
          {
            "label": "요청량",
            "text": "광고 ID별 하루 요청 4,320건 초과"
          },
          {
            "label": "클릭률",
            "text": "매체 클릭률 3%이상 등 비정상 패턴 점검"
          }
        ]
      },
      "emphasis": [
        "1.2억 원",
        "30%"
      ]
    },
    {
      "id": "case-25",
      "page": 25,
      "company": "nhn",
      "title": "광고 운영 관리 플랫폼 구축",
      "image": "assets/evidence-hd-25.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "캠페인 성과와 예산 소진 추이를 한 화면에 제공하는 광고 운영 도구 구축"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "영업·운영팀의 캠페인 성과와 예산 정보가 여러 엑셀 파일에 분산",
            "업무별 조회 지표와 예산 소진 현황을 한 화면에 제공"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "영업·운영 부서 요구사항 수집 및 업무별 지표·조회 목적 정리",
            "전환 전 광고 노출·클릭 빈도와 전일·전전일 동일 시각의 광고비 비교 지표 설계",
            "데이터 출처·집계·추출 조건 정의 및 통합 조회 화면 설계",
            "디자인·개발과 함께 통합 조회 및 예산 잔여 가능성 확인 기능 제공"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "캠페인 성과와 예산 소진 추이 통합 조회 도구 구축",
            "예산 잔여 가능성을 사전에 확인하는 운영 판단 지표 제공"
          ]
        }
      ],
      "role": "영업·운영 요구사항, 조회 지표와 집계 조건, 운영 화면 설계",
      "team": "BE 2명, FE 1명, 디자인 1명",
      "caption": null,
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "originals": [
        {
          "src": "assets/final-ppt-24-fig_nhn_admin.png",
          "label": "엑셀 수기 관리에서 통합 모니터링 화면으로 전환",
          "caption": "수기 관리에서 통합 모니터링으로 전환한 운영 구조",
          "width": 2257,
          "height": 800,
          "wide": true,
          "mediaType": "diagram",
          "galleryGroup": "g0",
          "groupTitle": "모니터링 구조와 운영 화면",
          "groupLayout": "single",
          "heading": "운영 구조",
          "previewWidth": 720
        },
        {
          "src": "assets/final-ppt-24-nhn_admin.jpg",
          "focusLabel": "캠페인 조회 영역",
          "focusRegion": [
            242,
            247,
            691,
            456
          ],
          "label": "운영 어드민 설계 자료",
          "caption": "캠페인별 성과 지표와 예산 소진 현황을 조회하는 화면 설계",
          "width": 933,
          "height": 703,
          "wide": false,
          "heading": "실제 운영 자료",
          "mediaType": "document",
          "galleryGroup": "g0",
          "groupTitle": "모니터링 구조와 운영 화면",
          "groupLayout": "single",
          "previewWidth": 680
        }
      ],
      "galleryColumns": 1,
      "evidenceTitle": "엑셀 수기 관리에서 통합 모니터링 화면으로 전환",
      "teamLabel": "협업 구성",
      "emphasis": []
    },
    {
      "id": "case-26",
      "page": 26,
      "company": "nhn",
      "title": "사용자 관심사 기반 타기팅 광고 상품 기획",
      "image": "assets/evidence-hd-26.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "사용자 검색 기록에서 주요 관심사를 선정해 관련 광고에 활용하는 상품 기획"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "검색어 원문만으로 구매 관심사에 맞는 광고 대상 선정에 한계",
            "검색 이력에서 가장 관련 있는 관심사 1개를 선정해 광고에 반영하는 상품 개발"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "웹 트래픽 5억 건 중 약 2,500만 건의 검색 키워드 매칭 가능성 검토",
            "이베이 기준으로 검색어 통합 및 최근 30일 검색 이력 저장 기준 설계",
            "최근 7일 검색 빈도·최신성을 점수화해 쿠키별 최상위 관심사 1개 선정",
            "전일 데이터로 가중치를 검증해 빈도와 최신성에 동일 가중치 설정, 선정 키워드의 이베이 광고 전달 방식 확정"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "검색 키워드 매칭 규모 검토 후 관심사 타기팅 광고 상품 출시",
            "검색 이력 30일 저장과 7일 점수에 기반한 관심사 1개 선정·전달 기준 마련",
            "실시간 데이터 활용을 후속 개선 과제로 선정"
          ]
        }
      ],
      "role": "사업성 검토, 검색어 매칭과 관심사 선정 기준 수립, 광고 데이터 전달 정책 설계",
      "team": "기획 2명, 데이터 분석 1명, DE 3명",
      "caption": null,
      "originals": [
        {
          "src": "assets/keyword-user-context.svg",
          "width": 960,
          "height": 1020,
          "label": "한 사용자의 검색 기록으로 관심사 키워드 1개를 선정하는 과정",
          "wide": true,
          "mediaType": "diagram",
          "previewWidth": 600
        }
      ],
      "galleryColumns": 1,
      "teamLabel": "협업 구성",
      "emphasis": [
        "5억 건",
        "2,500만 건",
        "30일",
        "7일",
        "1개"
      ],
      "layout": "comparison"
    },
    {
      "id": "case-27",
      "page": 27,
      "company": "nhn",
      "title": "광고 입찰 구조 개선 및 매출 성장",
      "image": "assets/evidence-hd-27.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "외부 광고 플랫폼도 참여할 수 있도록 입찰 범위를 확대하고 가격 정책과 낙찰 기준 개선"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "광고 요청이 내부 플랫폼에만 전달되어 외부 DSP가 입찰에 참여하기 어려운 구조",
            "외부 광고 플랫폼에도 입찰을 허용해 광고 거래 기회 확대"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "내부 DSP 대표 입찰을 외부 DSP 제안과 비교하는 2단계 입찰 구조 설계",
            "실제 입찰 로그 기반 매출 변화 시뮬레이션",
            "입찰 가격 조정안 9개의 손실과 추가 수익을 비교해 적용 정책 선정",
            "최저 입찰가·낙찰 규칙·요청과 응답 절차 정의 및 서비스 적용"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "해외 트래픽 거래가 가능한 입찰 구조 마련"
          ],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "외부 DSP 매출",
                  "value": "78% 증가",
                  "basis": "전년 동월 대비"
                },
                {
                  "label": "외부 DSP 입찰률",
                  "value": "10% 내외",
                  "basis": "기존 3% 미만에서 개선"
                }
              ]
            }
          ]
        }
      ],
      "role": "2단계 입찰·낙찰 정책 설계 및 입찰 가격 조정안 9개 비교·선정",
      "team": "BE, DE 2명, FE 1명, 디자인 1명",
      "caption": null,
      "originals": [
        {
          "src": "assets/final-ppt-26-fig_nhn_dsp.png",
          "label": "외부 DSP까지 참여하는 2차 입찰 구조로 전환",
          "caption": "외부 DSP가 참여하는 2차 입찰 구조",
          "width": 2257,
          "height": 900,
          "wide": true,
          "mediaType": "diagram",
          "galleryGroup": "g0",
          "groupTitle": "입찰 구조와 실제 요청·응답 흐름",
          "groupLayout": "single",
          "heading": "입찰 구조",
          "previewWidth": 740
        },
        {
          "src": "assets/final-ppt-26-exchange_flow.jpeg",
          "label": "입찰 요청과 응답 흐름 설계 자료",
          "caption": "거래 플랫폼 사이의 입찰 요청·응답 설계 자료",
          "width": 1014,
          "height": 510,
          "wide": false,
          "heading": "요청·응답 설계",
          "mediaType": "document",
          "galleryGroup": "g0",
          "groupTitle": "입찰 구조와 실제 요청·응답 흐름",
          "groupLayout": "single",
          "previewWidth": 675
        }
      ],
      "galleryColumns": 1,
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "evidenceTitle": "외부 DSP까지 참여하는 2차 입찰 구조로 전환",
      "teamLabel": "협업 구성",
      "emphasis": [
        "3%미만→10%내외",
        "78%"
      ]
    },
    {
      "id": "case-28",
      "page": 28,
      "company": "nhn",
      "title": "광고 유입 및 사용자 전환 분석",
      "image": "assets/evidence-hd-28.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "SQL 기반 광고 유입 이후 행동 분석과 광고주별 캠페인 개선안 도출"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "유입 수치만으로 방문 후 행동과 이탈 지점의 확인에 한계"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "광고주별 분석 목적에 따른 사용자 행동 가설과 검증 지표 정의",
            "SQL로 사용자 행동·광고 반응 데이터를 추출·가공해 가설 검증",
            "분석 결과를 캠페인 운영 개선안과 광고주별 맞춤 리포트로 제공"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "데이터 분석을 바탕으로 광고 집행 금액 확대",
            "맞춤 리포트 제공을 통한 추가 수익 창출"
          ]
        }
      ],
      "role": "행동 가설·검증 지표 수립, SQL 분석 및 광고주별 개선안 작성",
      "team": "데이터 분석 1명",
      "caption": null,
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "originals": [
        {
          "src": "assets/sep23-extra-image32.jpeg",
          "width": 1273,
          "height": 1054,
          "label": "광고 유입 후 행동과 단계별 이탈 분석",
          "caption": "SQL로 분석한 광고 유입 이후 행동과 이탈 지점. 광고주별 캠페인 개선안과 리포트에 활용",
          "wide": true,
          "mediaType": "analysis"
        }
      ],
      "galleryColumns": 1,
      "emphasis": [],
      "teamLabel": "협업 구성",
      "layout": "comparison"
    },
    {
      "id": "case-29",
      "page": 29,
      "company": "socialup",
      "title": "인플루언서 마케팅 플랫폼 신규 사업 기획",
      "image": "assets/evidence-hd-29.png?v=20260922-results",
      "sections": [
        {
          "title": "프로젝트 개요",
          "paragraphs": [
            "시장 검증부터 출시·운영·투자 유치까지 경험한 SNS 광고 거래 서비스 창업"
          ]
        },
        {
          "title": "문제 정의 및 목표",
          "items": [
            "광고주가 인플루언서별 견적 문의·선입금·결과 확인을 개별 진행해야 하는 부담"
          ]
        },
        {
          "title": "주요 업무",
          "items": [
            "광고주 인터뷰를 통해 거래 과정·요구사항·시장성 검증",
            "거래·안전결제(에스크로)·캠페인 관리·성과 리포트 기능 설계",
            "디자인·개발과 서비스 출시 협업 및 광고주·인플루언서 모집",
            "출시 후 이용 데이터를 토대로 거래·운영 정책 개선 및 투자 유치 추진"
          ]
        },
        {
          "title": "핵심 성과",
          "items": [
            "SNS 광고 오픈마켓 출시",
            "세션당 페이지 수와 이용 시간 3배 이상 개선"
          ],
          "outcomePairs": [
            {
              "metrics": [
                {
                  "label": "시드 투자 유치",
                  "value": "2억 원",
                  "basis": "SNS 광고 오픈마켓 사업 운영 및 투자 유치"
                },
                {
                  "label": "광고주 수요 검증",
                  "value": "약 100명",
                  "basis": "광고 거래 방식과 요구사항 인터뷰"
                },
                {
                  "label": "인플루언서 데이터 확보",
                  "value": "약 1,300명",
                  "basis": "제품 출시 후 인플루언서 모집 및 데이터 확보"
                }
              ]
            }
          ]
        }
      ],
      "role": "창업자로서 광고주 수요 검증, 거래·안전결제 정책 설계, 출시·운영 및 초기 투자 유치",
      "team": "기획 1명, 디자인 1명, 풀스택 개발 3명",
      "caption": null,
      "teamLabel": "협업 구성",
      "evidenceTitle": "광고 거래·관리·리포트 서비스 화면",
      "disclaimer": "일부 내부 자료는 공개 가능한 범위에서 발췌·비식별화 처리",
      "originals": [
        {
          "src": "assets/sep23-image33.png",
          "label": "메인",
          "caption": "광고 오픈마켓 메인 화면",
          "wide": false,
          "width": 1419,
          "height": 793,
          "mediaType": "desktop",
          "galleryGroup": "overview",
          "groupTitle": "서비스 메인",
          "groupLayout": "single",
          "previewWidth": 540
        },
        {
          "src": "assets/sep23-image35.png",
          "label": "광고 상품 탐색",
          "caption": "광고 상품을 카테고리와 가격 기준으로 탐색하는 화면",
          "wide": false,
          "width": 3180,
          "height": 2051,
          "mediaType": "desktop",
          "galleryGroup": "transaction",
          "groupTitle": "광고 상품 탐색과 구매",
          "groupLayout": "collection",
          "previewWidth": 640,
          "heading": "광고 상품 탐색"
        },
        {
          "src": "assets/sep23-image40.png",
          "label": "상품 상세와 구매",
          "caption": "판매자 상세 정보와 광고 견적·구매 옵션",
          "wide": false,
          "width": 1300,
          "height": 1433,
          "mediaType": "desktop",
          "galleryGroup": "transaction",
          "groupTitle": "광고 상품 탐색과 구매",
          "groupLayout": "collection",
          "previewWidth": 465,
          "heading": "상품 상세와 구매"
        },
        {
          "src": "assets/sep23-image39.png",
          "label": "주문·작업 관리",
          "caption": "주문과 작업 상태를 확인하고 거래를 관리하는 화면",
          "wide": false,
          "width": 1314,
          "height": 1292,
          "mediaType": "report",
          "galleryGroup": "operation",
          "groupTitle": "주문과 정산 운영",
          "groupLayout": "collection",
          "previewWidth": 360,
          "heading": "주문·작업 관리"
        },
        {
          "src": "assets/sep23-image37.png",
          "label": "정산·수익 관리",
          "caption": "정산·수익 현황, 출금 신청 및 출금 내역 확인 화면",
          "wide": false,
          "width": 1056,
          "height": 1553,
          "mediaType": "desktop",
          "galleryGroup": "operation",
          "groupTitle": "주문과 정산 운영",
          "groupLayout": "collection",
          "previewWidth": 360,
          "heading": "정산·수익 관리"
        }
      ],
      "galleryColumns": 2,
      "emphasis": [
        "2억 원",
        "1,300명",
        "3배",
        "100명"
      ]
    }
  ],
  "kakaoProjects": [
    {
      "id": "case-9",
      "title": "AI 개인화 메모리",
      "intro": "이전 대화에서 확인한 취향과 계획의 답변 활용 및 저장 정보 직접 관리 기능 기획·출시",
      "role": "저장 정책과 사용자 관리 기능 설계, 오류 분류와 프롬프트 개선·검증",
      "outcomes": [
        {
          "value": "저장·수정 평가 최고 평균 94.6%",
          "label": "개인화 메모리 출시 및 222개 저장·수정 시나리오 반복 평가"
        }
      ],
      "detailIds": [
        "case-9",
        "case-agent-quality",
        "case-memory-verticals"
      ],
      "labels": [
        "저장·관리",
        "프롬프트·평가",
        "다른 에이전트 활용"
      ],
      "challenge": "새 대화에서 동일한 조건을 재입력하는 부담과 필수 조건의 저장 누락 확인",
      "approach": "저장 정보와 수정 범위 기준 수립, 저장 오류별 프롬프트 수정 및 전체 시나리오 재평가",
      "company": "kakao",
      "position": "AI Product Manager"
    },
    {
      "id": "case-5",
      "title": "AI 대화분석 에이전트",
      "intro": "관련 기간과 채팅방의 대화를 조회해 답변하는 에이전트 기획·출시. 질문 예시: “지난주 친구들과 어떤 이야기를 했어?”",
      "role": "대화 선택과 동의부터 분석 시작까지 이용 흐름, 최근 조회 기간과 최대 업로드 기준, 긴 대화 처리와 답변 평가를 설계",
      "outcomes": [
        {
          "value": "분석 요청 대비 답변 전달률 45% → 70%",
          "label": "요청당 평균 업로드 채팅방 수 약 4배 · 모델·프롬프트 비교 평가 525회"
        }
      ],
      "detailIds": [
        "case-5",
        "case-6",
        "case-8",
        "case-10"
      ],
      "labels": [
        "이용 과정 개선",
        "긴 대화 처리",
        "답변 품질",
        "공유 콘텐츠"
      ],
      "challenge": "조회 채팅방 지정 부담, 모델 입력 용량 제약, 답변에 최종 약속이 반영되지 않는 오류 확인",
      "approach": "질문에 따른 조회 범위 추천, 대화 입력 구조 최적화 및 장문 분할 분석, 대화 원문 기반 답변 평가",
      "company": "kakao",
      "position": "AI Product Manager",
      "roleItems": [
        "사용자 이용 흐름 및 대화 조회 정책 설계",
        "LLM 입력 형식 및 장문 대화 분석 방식 설계",
        "AI 답변 품질 평가 기준 수립 및 적용 조합 선정",
        "출시 후 전환·이탈·처리 등 운영 지표 분석"
      ]
    }
  ],
  "tossProjects": [
    {
      "id": "toss-loans",
      "company": "toss",
      "position": "Product Owner",
      "title": "대출",
      "intro": "대출 비교·신청 단계별 이탈 원인 분석 및 전환 개선. 금융사 연동·상품 확대와 모집인 견적 비교를 위한 특례 추진",
      "role": "대출 제품 전략·개발 우선순위·핵심 지표 관리, 신청 과정 개선과 금융사 제휴·연동·제도 대응",
      "outcomes": [
        {
          "value": "1년간 매출 28배",
          "label": "대출 서비스 매출의 개선 전 대비 변화. 서비스 진입 대비 대출·상담 신청 완료율 개선 전의 8배"
        }
      ],
      "detailIds": [
        "case-14",
        "case-15",
        "case-19",
        "case-17",
        "case-18",
        "case-21"
      ],
      "labels": [
        "성장 전략",
        "금융사 연동",
        "상품 확대",
        "갈아타기 출시",
        "규제 특례",
        "신청 과정 개선"
      ]
    },
    {
      "id": "toss-insurance",
      "company": "toss",
      "position": "Product Owner",
      "title": "보험",
      "intro": "가입 내역과 보장을 우선 제공하는 보험 홈 개편 및 혜택 이용·상담 신청 경로 설계",
      "role": "보험 제품 전략·핵심 지표 관리, 상담 신청 경로와 보험 홈 개선·실험 설계",
      "outcomes": [
        {
          "value": "매출 121% 증가·홈 이탈 22% 감소",
          "label": "상담 신청 경로 개선·관리 중심 보험 홈 개편"
        }
      ],
      "detailIds": [
        "case-12",
        "case-13"
      ],
      "labels": [
        "상담 신청 경로",
        "보험 홈 개편"
      ]
    }
  ]
};
