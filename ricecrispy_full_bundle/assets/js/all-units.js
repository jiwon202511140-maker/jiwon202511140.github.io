window.UNIT_DATA_MAP = {
    "unit05":  {
                   "chapterNumber":  "Unit 05",
                   "chapterTitle":  "미분",
                   "sections":  [
                                    {
                                        "title":  "평균값 정리와 응용",
                                        "explanation":  "미분가능성과 증가성, 근사 오차를 연결합니다.",
                                        "concepts":  [
                                                         {
                                                             "title":  "미분의 정의",
                                                             "text":  "$f\u0027(a)=\\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}$가 존재하면 $f$는 $a$에서 미분가능하다."
                                                         },
                                                         {
                                                             "title":  "평균값 정리",
                                                             "text":  "$f$가 $[a,b]$에서 연속, $(a,b)$에서 미분가능이면 어떤 $c\\in(a,b)$가 존재하여 $f\u0027(c)=\\frac{f(b)-f(a)}{b-a}$이다."
                                                         }
                                                     ],
                                        "examples":  [
                                                         {
                                                             "title":  "예제 1",
                                                             "text":  "$f(x)=x^2$에 평균값 정리를 적용하여 $[1,3]$에서의 $c$를 구하라."
                                                         },
                                                         {
                                                             "title":  "예제 2",
                                                             "text":  "$f\u0027(x)=0$ for all $x\\in(a,b)$이면 $f$가 상수함수임을 증명하라."
                                                         }
                                                     ]
                                    }
                                ]
               },
    "unit06":  {
                   "chapterNumber":  "Unit 06",
                   "chapterTitle":  "Riemann-Stieltjes 적분",
                   "sections":  [
                                    {
                                        "title":  "적분 가능성 기준",
                                        "explanation":  "분할, 상합/하합, 적분가능성의 핵심 기준을 정리합니다.",
                                        "concepts":  [
                                                         {
                                                             "title":  "리만 적분가능성",
                                                             "text":  "유계함수 $f:[a,b]\\to\\mathbb{R}$에 대해 상합의 하한과 하합의 상한이 일치하면 $f$는 리만 적분가능하다."
                                                         },
                                                         {
                                                             "title":  "단조함수의 적분가능성",
                                                             "text":  "$f$가 $[a,b]$에서 단조이면 $f$는 리만 적분가능하다."
                                                         }
                                                     ],
                                        "examples":  [
                                                         {
                                                             "title":  "예제 1",
                                                             "text":  "함수 $f(x)=x$가 $[0,1]$에서 적분가능함을 분할을 사용해 보여라."
                                                         },
                                                         {
                                                             "title":  "예제 2",
                                                             "text":  "디리클레 함수 $f=\\chi_{\\mathbb{Q}}$가 $[0,1]$에서 리만 적분가능하지 않음을 설명하라."
                                                         }
                                                     ]
                                    }
                                ]
               },
    "unit03":  {
                   "chapterNumber":  "Unit 03",
                   "chapterTitle":  "수열과 급수",
                   "sections":  [
                                    {
                                        "title":  "수렴과 코시 조건",
                                        "explanation":  "수열의 수렴성, 코시 조건, 급수의 부분합을 연결합니다.",
                                        "concepts":  [
                                                         {
                                                             "title":  "수렴의 $\\epsilon$-정의",
                                                             "text":  "수열 $(a_n)$이 $L$로 수렴한다는 것은 $\\forall \\epsilon\u003e0, \\exists N \\in \\mathbb{N}$ s.t. $n\\ge N \\Rightarrow |a_n-L|\u003c\\epsilon$이다."
                                                         },
                                                         {
                                                             "title":  "코시 수열",
                                                             "text":  "$(a_n)$이 코시라는 것은 $\\forall \\epsilon\u003e0, \\exists N$ s.t. $m,n\\ge N \\Rightarrow |a_n-a_m|\u003c\\epsilon$이다. $\\mathbb{R}$에서 코시 수열은 수렴한다."
                                                         }
                                                     ],
                                        "examples":  [
                                                         {
                                                             "title":  "예제 1",
                                                             "text":  "$a_n=\\frac{n}{n+1}$이 $1$로 수렴함을 $\\epsilon$-정의로 증명하라."
                                                         },
                                                         {
                                                             "title":  "예제 2",
                                                             "text":  "급수 $\\sum_{n=1}^{\\infty} \\frac{1}{n^2}$의 부분합 수열이 코시임을 보여 급수의 수렴을 설명하라."
                                                         }
                                                     ]
                                    }
                                ]
               },
    "unit04":  {
                   "chapterNumber":  "Unit 04",
                   "chapterTitle":  "연속함수",
                   "sections":  [
                                    {
                                        "title":  "연속성과 콤팩트성",
                                        "explanation":  "연속함수의 기본 성질과 최대최소 정리, 중간값 정리를 다룹니다.",
                                        "concepts":  [
                                                         {
                                                             "title":  "연속성",
                                                             "text":  "함수 $f:A\\to\\mathbb{R}$가 $c\\in A$에서 연속이라는 것은 $x_n\\to c$이면 $f(x_n)\\to f(c)$와 동치이다."
                                                         },
                                                         {
                                                             "title":  "최대최소 정리",
                                                             "text":  "$K\\subset\\mathbb{R}$가 콤팩트이고 $f:K\\to\\mathbb{R}$가 연속이면 $f$는 $K$에서 최댓값과 최솟값을 갖는다."
                                                         }
                                                     ],
                                        "examples":  [
                                                         {
                                                             "title":  "예제 1",
                                                             "text":  "$f(x)=x^3-3x$가 구간 $[-2,2]$에서 최대/최소를 갖는 점을 찾아라."
                                                         },
                                                         {
                                                             "title":  "예제 2",
                                                             "text":  "$f(0)=-1, f(1)=2$인 연속함수 $f$에 대해 어떤 $c\\in(0,1)$가 존재하여 $f(c)=0$임을 보여라."
                                                         }
                                                     ]
                                    }
                                ]
               },
    "unit09":  {
                   "chapterNumber":  "Unit 09",
                   "chapterTitle":  "벡터해석 입문",
                   "sections":  [
                                    {
                                        "title":  "야코비안과 연쇄법칙",
                                        "explanation":  "벡터값 함수의 도함수 구조와 합성함수 미분을 다룹니다.",
                                        "concepts":  [
                                                         {
                                                             "title":  "야코비 행렬",
                                                             "text":  "$F: \\mathbb{R}^n\\to\\mathbb{R}^m$의 도함수는 $DF(a)=\\left(\\frac{\\partial F_i}{\\partial x_j}(a)\\right)$로 표현된다."
                                                         },
                                                         {
                                                             "title":  "연쇄법칙",
                                                             "text":  "$H=G\\circ F$이면 $DH(a)=DG(F(a))\\,DF(a)$가 성립한다."
                                                         }
                                                     ],
                                        "examples":  [
                                                         {
                                                             "title":  "예제 1",
                                                             "text":  "$F(x,y)=(x^2-y,xy)$의 야코비 행렬을 구하라."
                                                         },
                                                         {
                                                             "title":  "예제 2",
                                                             "text":  "$F(t)=(t,t^2), G(x,y)=x+y$일 때 $(G\\circ F)\u0027(t)$를 연쇄법칙으로 구하라."
                                                         }
                                                     ]
                                    }
                                ]
               },
    "unit10":  {
                   "chapterNumber":  "Unit 10",
                   "chapterTitle":  "적분론/함수열 종합",
                   "sections":  [
                                    {
                                        "title":  "극한과 적분의 교환",
                                        "explanation":  "균등수렴 조건에서 극한과 적분 교환 원리를 정리합니다.",
                                        "concepts":  [
                                                         {
                                                             "title":  "적분과 극한 교환",
                                                             "text":  "$f_n\\to f$가 $[a,b]$에서 균등수렴이고 각 $f_n$이 적분가능하면 $\\lim_{n\\to\\infty}\\int_a^b f_n = \\int_a^b f$가 성립한다."
                                                         },
                                                         {
                                                             "title":  "급수의 항별적분",
                                                             "text":  "함수급수 $\\sum u_n$이 균등수렴하고 각 항이 적분가능하면 $\\int\\sum u_n = \\sum\\int u_n$이 가능하다."
                                                         }
                                                     ],
                                        "examples":  [
                                                         {
                                                             "title":  "예제 1",
                                                             "text":  "$f_n(x)=\\frac{x}{n}$에서 $\\lim_{n\\to\\infty}\\int_0^1 f_n(x)dx$와 $\\int_0^1\\lim_{n\\to\\infty}f_n(x)dx$를 비교하라."
                                                         },
                                                         {
                                                             "title":  "예제 2",
                                                             "text":  "급수 $\\sum_{n=1}^{\\infty}\\frac{x^n}{n}$의 수렴구간 내에서 항별적분 가능성을 설명하라."
                                                         }
                                                     ]
                                    }
                                ]
               },
    "unit01":  {
                   "chapterNumber":  "Unit 01",
                   "chapterTitle":  "실수계의 공리",
                   "sections":  [
                                    {
                                        "title":  "실수 완비성의 출발",
                                        "explanation":  "이 단원은 첨부 강의노트(해석학_강의노트_이슬비_20251014.pdf)를 바탕으로 실수의 완비성과 순서 구조를 정리합니다. 모든 수식은 $...$ 형식으로 작성했습니다.",
                                        "attachments":  [
                                                            {
                                                                "label":  "해석학_강의노트_이슬비_20251014.pdf",
                                                                "href":  "해석학_강의노트_이슬비_20251014.pdf"
                                                            }
                                                        ],
                                        "concepts":  [
                                                         {
                                                             "title":  "아르키메데스 원리",
                                                             "text":  "$x \u003e 0$와 임의의 $y \\in \\mathbb{R}$에 대해 어떤 자연수 $n \\in \\mathbb{N}$가 존재하여 $nx \u003e y$를 만족한다."
                                                         },
                                                         {
                                                             "title":  "상한 공리",
                                                             "text":  "공집합이 아니고 위로 유계인 집합 $S \\subset \\mathbb{R}$는 최소상계 $\\sup S$를 가진다."
                                                         }
                                                     ],
                                        "examples":  [
                                                         {
                                                             "title":  "예제 1: 아르키메데스 원리",
                                                             "text":  "$x\u003e0$일 때, $\\exists n\\in\\mathbb{N}$ such that $n\u003ex^{-1}$임을 보이고, 따라서 $\\frac{1}{n}\u003cx$인 자연수 $n$의 존재를 보여라."
                                                         },
                                                         {
                                                             "title":  "예제 2: 상한 공리",
                                                             "text":  "$A=\\{a\\in\\mathbb{R}: a^2\u003c2\\}$에 대해 $A$가 위로 유계임을 보이고 $\\sup A=\\sqrt{2}$임을 증명하라."
                                                         }
                                                     ]
                                    }
                                ]
               },
    "unit02":  {
                   "chapterNumber":  "Unit 02",
                   "chapterTitle":  "기본 위상",
                   "sections":  [
                                    {
                                        "title":  "열린집합과 닫힌집합",
                                        "explanation":  "실수축의 위상적 구조를 바탕으로 극한, 내부, 폐포를 다룹니다.",
                                        "concepts":  [
                                                         {
                                                             "title":  "열린집합의 정의",
                                                             "text":  "집합 $U \\subset \\mathbb{R}$가 열린집합이라는 것은 각 $x \\in U$에 대해 어떤 $r\u003e0$가 존재하여 $(x-r,x+r) \\subset U$임을 뜻한다."
                                                         },
                                                         {
                                                             "title":  "닫힌집합 판정",
                                                             "text":  "집합 $F$가 닫혀 있다는 것은 $F^c$가 열린집합임과 동치이고, 동치로서 $F$가 모든 극한점을 포함한다는 조건과 같다."
                                                         }
                                                     ],
                                        "examples":  [
                                                         {
                                                             "title":  "예제 1",
                                                             "text":  "$A=(0,1) \\cup (1,2)$의 내부, 폐포, 경계를 구하라."
                                                         },
                                                         {
                                                             "title":  "예제 2",
                                                             "text":  "수열 $x_n=1-\\frac{1}{n}$의 극한을 이용하여 $[0,1]$이 닫힌집합임을 보여라."
                                                         }
                                                     ]
                                    }
                                ]
               },
    "unit07":  {
                   "chapterNumber":  "Unit 07",
                   "chapterTitle":  "함수열",
                   "sections":  [
                                    {
                                        "title":  "점별수렴과 균등수렴",
                                        "explanation":  "함수열 수렴 개념의 차이를 예제로 비교합니다.",
                                        "concepts":  [
                                                         {
                                                             "title":  "점별수렴",
                                                             "text":  "$f_n\\to f$ 점별수렴은 각 $x$에 대해 $\\lim_{n\\to\\infty}f_n(x)=f(x)$를 의미한다."
                                                         },
                                                         {
                                                             "title":  "균등수렴",
                                                             "text":  "$f_n\\to f$ 균등수렴은 $\\forall \\epsilon\u003e0, \\exists N$ s.t. $n\\ge N \\Rightarrow \\sup_{x\\in E}|f_n(x)-f(x)|\u003c\\epsilon$을 뜻한다."
                                                         }
                                                     ],
                                        "examples":  [
                                                         {
                                                             "title":  "예제 1",
                                                             "text":  "$f_n(x)=x^n$ on $[0,1]$의 점별극한을 구하고 균등수렴 여부를 판정하라."
                                                         },
                                                         {
                                                             "title":  "예제 2",
                                                             "text":  "$f_n(x)=\\frac{x}{n}$ on $[0,1]$이 균등수렴함을 증명하라."
                                                         }
                                                     ]
                                    }
                                ]
               },
    "unit08":  {
                   "chapterNumber":  "Unit 08",
                   "chapterTitle":  "다변수 함수",
                   "sections":  [
                                    {
                                        "title":  "편미분과 선형근사",
                                        "explanation":  "다변수 함수의 미분가능성을 국소 선형화 관점으로 봅니다.",
                                        "concepts":  [
                                                         {
                                                             "title":  "편미분",
                                                             "text":  "$f(x,y)$의 $x$에 대한 편미분은 $\\frac{\\partial f}{\\partial x}(a,b)=\\lim_{h\\to0}\\frac{f(a+h,b)-f(a,b)}{h}$이다."
                                                         },
                                                         {
                                                             "title":  "전미분",
                                                             "text":  "$f$가 $(a,b)$에서 미분가능이면 $f(a+h,b+k)=f(a,b)+Ah+Bk+o(\\sqrt{h^2+k^2})$ 형태의 선형근사가 존재한다."
                                                         }
                                                     ],
                                        "examples":  [
                                                         {
                                                             "title":  "예제 1",
                                                             "text":  "$f(x,y)=x^2y+e^{xy}$에서 $\\frac{\\partial f}{\\partial x},\\frac{\\partial f}{\\partial y}$를 구하라."
                                                         },
                                                         {
                                                             "title":  "예제 2",
                                                             "text":  "$f(x,y)=\\sqrt{x^2+y^2}$가 $(0,0)$에서 미분가능한지 판정하라."
                                                         }
                                                     ]
                                    }
                                ]
               }
};
