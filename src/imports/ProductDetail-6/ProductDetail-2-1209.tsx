import React, { useContext } from 'react';
import svgPaths from "./svg-48u51jsyqi";
import imgGlobalBuyerProfile from "./74f71b26c7887ef3ebcb263a78dc7f5504794003.png";
import imgImage7 from "./17caac3a5c3fbde7a306839a315a012d42b50dee.png";
import { useProductBySlug } from '../../lib/hooks';
import type { Product } from '../../lib/types';
import { useRequestList } from '../../lib/RequestListContext';

type ProductContextType = {
  product: Product | null;
};

const ProductContext = React.createContext<ProductContextType>({ product: null });

function Container() {
  return (
    <div className="h-[12px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 12">
        <g id="Container">
          <path d={svgPaths.p2bce57c0} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center relative size-[40px]" data-name="Button">
      <Container />
    </div>
  );
}

function ButtonCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center py-[13px] relative shrink-0" data-name="Button:css-transform">
      <div className="flex items-center justify-center relative shrink-0 size-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Button />
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Alibaba_PuHuiTi:Heavy',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white tracking-[1px] whitespace-nowrap">
        <p className="leading-[28px]">HARMONIA</p>
      </div>
    </div>
  );
}

function GlobalBuyerProfile() {
  return (
    <div className="relative shrink-0 size-[46.316px]" data-name="Global Buyer Profile">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-[2.5%] max-w-none size-[95%] top-[2.5%]" src={imgGlobalBuyerProfile} />
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#e9e8e5] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] size-[40px]" data-name="Background">
      <GlobalBuyerProfile />
    </div>
  );
}

function BackgroundCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center py-[13px] relative shrink-0" data-name="Background:css-transform">
      <div className="flex items-center justify-center relative shrink-0 size-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Background />
        </div>
      </div>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="backdrop-blur-[12px] bg-[#903f00] content-stretch flex h-[64px] items-center justify-between pl-[25px] pr-[25.02px] relative shrink-0 w-[390px]" data-name="Header - TopAppBar">
      <ButtonCssTransform />
      <Container1 />
      <BackgroundCssTransform />
    </div>
  );
}

function HeaderTopNavigationShellSuppressedForThisFocusedLandingStateButKeepingAMinimalistHeader() {
  return (
    <div className="absolute bg-[#903f00] content-stretch flex flex-col items-center justify-center left-0 right-0 top-0" data-name="Header - Top Navigation (Shell suppressed for this focused landing state, but keeping a minimalist header)">
      <HeaderTopAppBar />
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[21px]">Category</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[8px] relative shrink-0 w-[4.933px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.93333 8">
        <g id="Container">
          <path d={svgPaths.p39c06800} fill="var(--fill-0, #564338)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[21px]">Main Course Series</p>
      </div>
    </div>
  );
}

function BreadcrumbMetaNavigation() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Breadcrumb / Meta Navigation">
      <Link />
      <Container2 />
      <Link1 />
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Frame">
          <path d={svgPaths.p263be480} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="bevel" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}

function MainImageCard() {
  const { product } = useContext(ProductContext);
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-0 overflow-clip p-[16px] right-0 rounded-[8px] shadow-[0px_0px_4px_1px_rgba(0,0,0,0.25)] top-0" data-name="Main Image Card">
      <div className="h-[239px] relative rounded-[8px] shrink-0 w-[324px]" data-name="image 7">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
          <img alt="" className="absolute h-[135.56%] left-[0.04%] max-w-none top-[-8.97%] w-full" src={product?.image_url || imgImage7} />
        </div>
      </div>
    </div>
  );
}

function LeftHeroImagery() {
  return (
    <div className="absolute h-[276.5px] left-0 right-0 top-0" data-name="Left: Hero Imagery">
      <MainImageCard />
    </div>
  );
}

function Heading() {
  const { product } = useContext(ProductContext);
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[56px] tracking-[-1.12px] w-full">
        <p className="leading-[61.6px]">{product?.name || 'Braised Beef Shank in Sauce'}</p>
      </div>
    </div>
  );
}

function Container3() {
  const { product } = useContext(ProductContext);
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[20px] w-full">
        <p className="leading-[28px]">{product?.name_cn ? `(${product.name_cn})` : '(酱藏慢卤牛腱)'}</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#e9e8e5] content-stretch flex flex-col h-[29px] items-start px-[12px] py-[4px] relative rounded-[2px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[21px]">Recommendations</p>
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#e9e8e5] content-stretch flex flex-col h-[29px] items-start px-[12px] py-[4px] relative rounded-[2px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[21px]">Gift box compatibility</p>
      </div>
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#ffdbca] content-stretch flex flex-col h-[29px] items-start px-[12px] py-[4px] relative rounded-[2px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#331200] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[21px]">Retail chain</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-start flex flex-wrap gap-[12px] items-start pt-[8px] relative shrink-0 w-[343px]" data-name="Container">
      <Background1 />
      <Background2 />
      <Background3 />
    </div>
  );
}

function HeaderSection() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pb-[32px] relative shrink-0 w-full" data-name="Header Section">
      <Heading />
      <Container3 />
      <Container4 />
    </div>
  );
}

function HeaderSectionMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[40px] relative shrink-0 w-full" data-name="Header Section:margin">
      <HeaderSection />
    </div>
  );
}

function NarrativeDescription() {
  const { product } = useContext(ProductContext);
  const desc = product?.description || 'Crafted for the discerning palate, this deeply aromatic cut presents a masterful balance of rich soy infusion and clear, tender muscle texture. Slow-braised to preserve its structural integrity while ensuring a melt-in-the-mouth savory finish, it serves as an impeccable centerpiece for high-end retail or premium gifting assortments.';
  const lines = desc.split('\n');
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pb-[0.67px] right-0 top-[-0.92px]" data-name="Narrative Description">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[16px] whitespace-nowrap">
        {lines.map((line, i) => (
          <p key={i} className={`leading-[25.6px]${i < lines.length - 1 ? ' mb-0' : ''}`}>{line}</p>
        ))}
      </div>
    </div>
  );
}

function NarrativeDescriptionMargin() {
  return (
    <div className="h-[252.75px] relative shrink-0 w-full" data-name="Narrative Description:margin">
      <NarrativeDescription />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[98px]" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[21px]">Specifications</p>
      </div>
    </div>
  );
}

function Container7() {
  const { product } = useContext(ProductContext);
  return (
    <div className="h-[26px] relative shrink-0 w-[182px]" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] left-[89px] not-italic text-[#1a1c1a] text-[16px] top-[12.75px] whitespace-nowrap">
        <p className="leading-[25.6px]">{product?.specification || '180g / 320g'}</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container6 />
      <Container7 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[98px]" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[21px]">Shelf life</p>
      </div>
    </div>
  );
}

function Container10() {
  const { product } = useContext(ProductContext);
  return (
    <div className="h-[25.59px] relative shrink-0 w-[196px]" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] left-[55px] not-italic text-[#1a1c1a] text-[16px] top-[12.75px] whitespace-nowrap">
        <p className="leading-[25.6px]">{product?.shelf_life || '12 months (frozen)'}</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container10 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[98px]" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[21px]">How to consume</p>
      </div>
    </div>
  );
}

function Container13() {
  const { product } = useContext(ProductContext);
  return (
    <div className="h-[25.59px] relative shrink-0 w-[196px]" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] left-[62px] not-italic text-[#1a1c1a] text-[16px] top-[12.16px] w-[134px]">
        <p className="leading-[25.6px]">{product?.how_to_consume || ' eat after heating '}</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container12 />
      <Container13 />
    </div>
  );
}

function SpecificationsListNoLineRuleApplied() {
  return (
    <div className="bg-[#f4f3f1] relative rounded-[2px] shrink-0 w-full" data-name="Specifications List (No-Line Rule Applied)">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[32px] relative size-full">
        <Container5 />
        <Container8 />
        <Container11 />
      </div>
    </div>
  );
}

function SpecificationsListNoLineRuleAppliedMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[48px] relative shrink-0 w-full" data-name="Specifications List (No-Line Rule Applied):margin">
      <SpecificationsListNoLineRuleApplied />
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[21px] relative shrink-0 w-[20.7px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.7 21">
        <g id="Container">
          <path d={svgPaths.p7fb5300} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  const { isInList } = useRequestList();
  const inList = isInList('Article - Item 1');
  return (
    <div className="bg-[#b45309] content-stretch flex gap-[12px] items-center justify-center py-[16px] relative shrink-0 w-full" data-name="Button">
      <Container14 />
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-center text-white whitespace-nowrap">
        <p className="leading-[28px]">{inList ? 'Added' : 'Add to list'}</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Container">
          <path d={svgPaths.p1c92c780} fill="var(--fill-0, #903F00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex gap-[11.99px] items-center justify-center px-px py-[17px] relative rounded-[2px] shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <Container15 />
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[18px] text-center whitespace-nowrap">
        <p className="leading-[28px]">Download Product Description (PDF)</p>
      </div>
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Actions">
      <Button1 />
      <Button2 />
    </div>
  );
}

function RightProductNarrativeActions() {
  return (
    <div className="absolute content-stretch flex flex-col h-[858.52px] items-start justify-between left-0 right-0 top-[312.5px]" data-name="Right: Product Narrative & Actions">
      <HeaderSectionMargin />
      <NarrativeDescriptionMargin />
      <SpecificationsListNoLineRuleAppliedMargin />
      <Actions />
    </div>
  );
}

function AsymmetricalProductLayout() {
  return (
    <div className="h-[1329.625px] relative shrink-0 w-full" data-name="Asymmetrical Product Layout">
      <LeftHeroImagery />
      <RightProductNarrativeActions />
    </div>
  );
}

function MainContentCanvas() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-0 max-w-[1280px] pb-[32px] pt-[16px] px-[16px] right-0 top-[64px]" data-name="Main Content Canvas">
      <BreadcrumbMetaNavigation />
      <Frame />
      <AsymmetricalProductLayout />
    </div>
  );
}

function Margin() {
  return (
    <div className="h-[22px] relative shrink-0 w-[18px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 22">
        <g id="Margin">
          <path d={svgPaths.p20793584} fill="var(--fill-0, #564338)" fillOpacity="0.6" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(86,67,56,0.6)] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[normal]">theme</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[48px] top-1/2" data-name="Link">
      <Margin />
      <Container16 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="h-[16.364px] relative shrink-0 w-[18px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 16.3636">
        <g id="Margin">
          <path d={svgPaths.p2889b5c0} fill="var(--fill-0, #B45309)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col h-[17.273px] items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] h-[17.273px] justify-center leading-[0] not-italic relative shrink-0 text-[#b45309] text-[12px] tracking-[0.5px] uppercase w-[34.545px]">
        <p className="leading-[17px]">SORT</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex flex-col gap-[0.364px] h-[33.636px] items-center justify-center relative" data-name="Link">
      <Margin1 />
      <Container17 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[16px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 24">
        <g id="Margin">
          <path d={svgPaths.pc679c40} fill="var(--fill-0, #564338)" fillOpacity="0.6" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(86,67,56,0.6)] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">REQUEST</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[220px] top-[calc(50%-1px)]" data-name="Link">
      <Margin2 />
      <Container18 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Margin">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Margin">
          <path d={svgPaths.p12995800} fill="var(--fill-0, #988C84)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#988c84] text-[12px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">ME</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[322px] top-[calc(50%-1px)]" data-name="Link">
      <Margin3 />
      <Container19 />
    </div>
  );
}

function BottomNavBarMobile() {
  return (
    <div className="absolute backdrop-blur-[8px] bg-[rgba(250,249,246,0.9)] border-[rgba(180,83,9,0.1)] border-solid border-t h-[80px] left-0 shadow-[0px_-4px_20px_0px_rgba(86,67,56,0.05)] top-[1615px] w-[390px]" data-name="BottomNavBar (Mobile)">
      <Link2 />
      <div className="-translate-y-1/2 absolute flex h-[37px] items-center justify-center left-[135px] top-[calc(50%+1px)] w-[38px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "40" } as React.CSSProperties}>
        <div className="flex-none scale-x-[110.00000000000001%] scale-y-[110.00000000000001%]">
          <Link3 />
        </div>
      </div>
      <Link4 />
      <Link5 />
    </div>
  );
}

export default function ProductDetail() {
  const { product } = useProductBySlug('beef-shank');
  return (
    <ProductContext.Provider value={{ product }}>
      <div className="bg-white relative size-full" data-name="Product Detail">
        <HeaderTopNavigationShellSuppressedForThisFocusedLandingStateButKeepingAMinimalistHeader />
        <MainContentCanvas />
        <BottomNavBarMobile />
      </div>
    </ProductContext.Provider>
  );
}