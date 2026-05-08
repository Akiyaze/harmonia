import React, { useContext, useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import svgPaths from "./svg-5zxyzrfdwn";
import imgImage7 from "./17caac3a5c3fbde7a306839a315a012d42b50dee.png";
import imgPepperyBraisedPorkEar from "./0b03dfd18cfd94f75d68b84dece7027bd56f5a3a.png";
import imgImage6 from "./adc8d5a8896734f520d652b27ade6f92df02c0a3.png";
import imgImage10 from "./a4ac2f5413f5809c6a39af34c4cc0fb20e738e9b.png";
import { useRequestList } from '../../lib/RequestListContext';
import imgImage11 from "./d76e4986b37442d499936e3f81d009e47d17ece5.png";
import imgImage12 from "./55f18df203ba7ef7163b2a012cece09e5234ead4.png";
import imgImage13 from "./a9a89f5fc12c21b0a2f5d817f4c8a5e653d52eb0.png";
import imgImage from "./10655a55ec79232904a9e80359c3adde980f24fb.png";
import imgImage14 from "./3c619d4ffaa6dcf934d568920b85e161c11aee11.png";
import imgGlobalBuyerProfile from "./74f71b26c7887ef3ebcb263a78dc7f5504794003.png";
import { useProductsByCategory } from '../../lib/hooks';
import type { Product } from '../../lib/types';

type ProductListContextType = {
  mainProducts: Product[];
  sideProducts: Product[];
};

const ProductListContext = React.createContext<ProductListContextType>({
  mainProducts: [],
  sideProducts: [],
});

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[36px] tracking-[-0.72px] w-full">
        <p className="leading-[40px]">Product List</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[672px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[18px] w-full">
        <p className="leading-[29.25px]">Explore our meticulously crafted heritage of Chinese culinary culture.</p>
      </div>
    </div>
  );
}

function Container1() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"
      data-name="Container"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <Heading />
      <Container2 />
    </motion.div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[24px] tracking-[-0.6px] whitespace-nowrap">
          <p className="leading-[32px]">Main Course Series</p>
        </div>
      </div>
    </div>
  );
}

function Link() {
  return <div className="h-[20px] shrink-0 w-0" data-name="Link" />;
}

function HorizontalBorder() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  return (
    <motion.div
      ref={ref}
      className="content-stretch flex items-end justify-between pb-[17px] relative shrink-0 w-full"
      data-name="HorizontalBorder"
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div aria-hidden="true" className="absolute border-[rgba(221,193,179,0.2)] border-b border-solid inset-0 pointer-events-none" />
      <Heading1 />
      <Link />
    </motion.div>
  );
}

function Container5() {
  return <div className="absolute h-[23px] left-[16px] top-[16px] w-[132.47px]" data-name="Container" />;
}

function Container4() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[0];
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Container">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center p-[8px] relative size-full">
          <div className="h-[239px] relative rounded-[8px] shrink-0 w-[324px]" data-name="image 7">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
              <img alt="" className="absolute h-[135.56%] left-[0.04%] max-w-none top-[-8.97%] w-full" src={product?.image_url || imgImage7} />
            </div>
          </div>
          <Container5 />
        </div>
      </div>
    </div>
  );
}

function Heading2() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[0];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[18px] w-full">
        <p className="leading-[28px]">{product?.name || 'Braised Beef Shank in Sauce'}</p>
      </div>
    </div>
  );
}

function Container7() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[0];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] w-full">
        <p className="leading-[20px]">{product?.name_cn || '酱藏慢卤牛腱'}</p>
      </div>
    </div>
  );
}

function Container9() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[0];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">{product?.price_text || 'Inquire for Price'}</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 size-[8.167px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 8.16667">
        <g id="Container">
          <path d={svgPaths.p10ad69c0} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function ButtonAddToRequest() {
  const { isInList } = useRequestList();
  const inList = isInList('Article - Item 1');
  return (
    <motion.div
      className="content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[40px] cursor-pointer"
      style={{ backgroundImage: "linear-gradient(45deg, rgb(144, 63, 0) 0%, rgb(180, 83, 9) 100%)" }}
      data-name="Button - Add to request"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {inList ? (
        <div className="relative shrink-0 size-[8.167px]" data-name="Container">
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 8.16667 8.16667">
            <path d="M1.5 4.08L3.33 5.92L6.67 2.58" stroke="white" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
      ) : (
        <Container10 />
      )}
    </motion.div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex items-center justify-between pt-[12px] relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <ButtonAddToRequest />
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start p-[24px] relative size-full">
        <Heading2 />
        <Container7 />
        <Container8 />
      </div>
    </div>
  );
}

function ArticleItem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      className="bg-white col-1 justify-self-stretch relative rounded-[20px] row-1 self-start shrink-0 cursor-pointer"
      data-name="Article - Item 1"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.5, delay: 0, ease: 'easeOut' }}
      whileHover={{ y: -4, boxShadow: '0px 0px 12px 2px rgba(0,0,0,0.15)' }}
    >
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container4 />
        <Container6 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_0px_4px_1px_rgba(0,0,0,0.25)]" />
    </motion.div>
  );
}

function PepperyBraisedPorkEar() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[1];
  return (
    <div className="h-[239px] relative rounded-[8px] shrink-0 w-full" data-name="Peppery Braised Pork Ear">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
        <img alt="" className="absolute h-[135.56%] left-0 max-w-none top-[-17.78%] w-full" src={product?.image_url || imgPepperyBraisedPorkEar} />
      </div>
    </div>
  );
}

function Container12() {
  return <div className="absolute h-[23px] left-[16px] top-[16px] w-[115.88px]" data-name="Container" />;
}

function Container11() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[1];
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Container">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center p-[8px] relative size-full">
          <PepperyBraisedPorkEar />
          <Container12 />
        </div>
      </div>
    </div>
  );
}

function Heading3() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[1];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[18px] w-full">
        <p className="leading-[28px]">{product?.name || 'Spicy Crispy Braised Pig Ears'}</p>
      </div>
    </div>
  );
}

function Container14() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[1];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] w-full">
        <p className="leading-[20px]">{product?.name_cn || '椒香脆卤猪耳'}</p>
      </div>
    </div>
  );
}

function Container16() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[1];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">{product?.price_text || 'Inquire for Price'}</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0 size-[8.167px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 8.16667">
        <g id="Container">
          <path d={svgPaths.p10ad69c0} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function ButtonAddToRequest1() {
  const { isInList } = useRequestList();
  const inList = isInList('Article - Item 2');
  return (
    <motion.div
      className="content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[40px] cursor-pointer"
      style={{ backgroundImage: "linear-gradient(45deg, rgb(144, 63, 0) 0%, rgb(180, 83, 9) 100%)" }}
      data-name="Button - Add to request"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {inList ? (
        <div className="relative shrink-0 size-[8.167px]" data-name="Container">
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 8.16667 8.16667">
            <path d="M1.5 4.08L3.33 5.92L6.67 2.58" stroke="white" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
      ) : (
        <Container17 />
      )}
    </motion.div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex items-center justify-between pt-[12px] relative shrink-0 w-full" data-name="Container">
      <Container16 />
      <ButtonAddToRequest1 />
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start p-[24px] relative size-full">
        <Heading3 />
        <Container14 />
        <Container15 />
      </div>
    </div>
  );
}

function ArticleItem1() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      className="bg-white col-1 justify-self-stretch relative rounded-[20px] row-2 self-start shrink-0 cursor-pointer"
      data-name="Article - Item 2"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
      whileHover={{ y: -4, boxShadow: '0px 0px 12px 2px rgba(0,0,0,0.15)' }}
    >
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container11 />
        <Container13 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_0px_4px_1px_rgba(0,0,0,0.25)]" />
    </motion.div>
  );
}

function Container19() {
  return <div className="absolute h-[23px] left-[16px] top-[16px] w-[109.36px]" data-name="Container" />;
}

function Container18() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[2];
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Container">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center p-[8px] relative size-full">
          <div className="h-[239px] relative rounded-[8px] shrink-0 w-full" data-name="image 6">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
              <img alt="" className="absolute h-[100.08%] left-[-2%] max-w-none top-[-0.08%] w-[103.99%]" src={product?.image_url || imgImage6} />
            </div>
          </div>
          <Container19 />
        </div>
      </div>
    </div>
  );
}

function Heading4() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[2];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[18px] w-full">
        <p className="leading-[28px]">{product?.name || 'Amber Soft Braised Meat Slices'}</p>
      </div>
    </div>
  );
}

function Container21() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[2];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[14px] w-full">
        <p className="leading-[20px]">{product?.name_cn || '琥珀柔卤肉片'}</p>
      </div>
    </div>
  );
}

function Container23() {
  const { mainProducts } = useContext(ProductListContext);
  const product = mainProducts[2];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[16px] whitespace-nowrap">
        <p className="leading-[24px]">{product?.price_text || 'Inquire for Price'}</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0 size-[8.167px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 8.16667">
        <g id="Container">
          <path d={svgPaths.p10ad69c0} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function ButtonAddToRequest2() {
  const { isInList } = useRequestList();
  const inList = isInList('Article - Item 3');
  return (
    <motion.div
      className="content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[40px] cursor-pointer"
      style={{ backgroundImage: "linear-gradient(45deg, rgb(144, 63, 0) 0%, rgb(180, 83, 9) 100%)" }}
      data-name="Button - Add to request"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {inList ? (
        <div className="relative shrink-0 size-[8.167px]" data-name="Container">
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 8.16667 8.16667">
            <path d="M1.5 4.08L3.33 5.92L6.67 2.58" stroke="white" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
      ) : (
        <Container24 />
      )}
    </motion.div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex items-center justify-between pt-[12px] relative shrink-0 w-full" data-name="Container">
      <Container23 />
      <ButtonAddToRequest2 />
    </div>
  );
}

function Container20() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start p-[24px] relative size-full">
        <Heading4 />
        <Container21 />
        <Container22 />
      </div>
    </div>
  );
}

function ArticleItem2() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      className="bg-white col-1 justify-self-stretch relative rounded-[20px] row-3 self-start shrink-0 cursor-pointer"
      data-name="Article - Item 3"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
      whileHover={{ y: -4, boxShadow: '0px 0px 12px 2px rgba(0,0,0,0.15)' }}
    >
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container18 />
        <Container20 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_0px_4px_1px_rgba(0,0,0,0.25)]" />
    </motion.div>
  );
}

function Container3() {
  return (
    <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[___413px_413px_413px] relative shrink-0 w-full" data-name="Container">
      <ArticleItem />
      <ArticleItem1 />
      <ArticleItem2 />
    </div>
  );
}

function SectionMainCourses() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-name="Section - Main Courses">
      <HorizontalBorder />
      <Container3 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="relative shrink-0" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[24px] tracking-[-0.6px] whitespace-nowrap">
          <p className="leading-[32px]">Side Dish Series</p>
        </div>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="relative shrink-0" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap">
          <p className="leading-[20px]">View All</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  return (
    <motion.div
      ref={ref}
      className="content-stretch flex items-end justify-between pb-[17px] relative shrink-0 w-full"
      data-name="HorizontalBorder"
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div aria-hidden="true" className="absolute border-[rgba(221,193,179,0.2)] border-b border-solid inset-0 pointer-events-none" />
      <Heading5 />
      <Link1 />
    </motion.div>
  );
}

function Container26() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[0];
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Container">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center p-[8px] relative size-full">
          <div className="h-[324px] relative rounded-[8px] shrink-0 w-full" data-name="image 10">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
              <img alt="" className="absolute h-[152.29%] left-0 max-w-none top-[-52.29%] w-full" src={product?.image_url || imgImage10} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Heading6() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[0];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[16px] w-full">
        <p className="leading-[24px]">{product?.name || 'Lotus Root Slices'}</p>
      </div>
    </div>
  );
}

function Heading3Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full" data-name="Heading 3:margin">
      <Heading6 />
    </div>
  );
}

function Container28() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[0];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] w-full">
        <p className="leading-[16px]">{product?.name_cn || '玉润藕片'}</p>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0 w-full" data-name="Margin">
      <Container28 />
    </div>
  );
}

function Background() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[0];
  const tag = product?.tags?.[0] || 'Vegetarian';
  return (
    <div className="bg-[#f4f3f1] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[2px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">{tag}</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p38ac19c0} fill="var(--fill-0, #903F00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function ButtonAdd() {
  const { isInList } = useRequestList();
  const inList = isInList('Article - Side 1');
  return (
    <motion.div
      className="bg-[#e9e8e5] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[32px] cursor-pointer"
      data-name="Button - Add"
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
    >
      {inList ? (
        <div className="relative shrink-0 size-[10.5px]" data-name="Container">
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 10.5 10.5">
            <path d="M2 5.25L4.5 7.75L8.5 3.25" stroke="#903F00" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
      ) : (
        <Container30 />
      )}
    </motion.div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Background />
      <ButtonAdd />
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between p-[16px] relative size-full">
        <Heading3Margin />
        <Margin />
        <Container29 />
      </div>
    </div>
  );
}

function ArticleSide() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      className="bg-white col-1 justify-self-stretch relative rounded-[8px] row-1 self-start shrink-0 cursor-pointer"
      data-name="Article - Side 1"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.45, delay: 0, ease: 'easeOut' }}
      whileHover={{ y: -3, boxShadow: '0px 0px 12px 2px rgba(0,0,0,0.15)' }}
    >
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container26 />
        <Container27 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_4px_1px_rgba(0,0,0,0.25)]" />
    </motion.div>
  );
}

function Container31() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[1];
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Container">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center p-[8px] relative size-full">
          <div className="relative rounded-[8px] shrink-0 size-[324px]" data-name="image 11">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={product?.image_url || imgImage11} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Heading7() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[1];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[16px] w-full">
        <p className="leading-[24px]">{product?.name || 'Green Bean Sprouts'}</p>
      </div>
    </div>
  );
}

function Heading3Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full" data-name="Heading 3:margin">
      <Heading7 />
    </div>
  );
}

function Container33() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[1];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] w-full">
        <p className="leading-[16px]">{product?.name_cn || '青露芸豆'}</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0 w-full" data-name="Margin">
      <Container33 />
    </div>
  );
}

function Background1() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[1];
  const tag = product?.tags?.[0] || 'Fresh Seasonal';
  return (
    <div className="bg-[#f4f3f1] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[2px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">{tag}</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p38ac19c0} fill="var(--fill-0, #903F00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function ButtonAdd1() {
  const { isInList } = useRequestList();
  const inList = isInList('Article - Side 2');
  return (
    <motion.div
      className="bg-[#e9e8e5] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[32px] cursor-pointer"
      data-name="Button - Add"
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
    >
      {inList ? (
        <div className="relative shrink-0 size-[10.5px]" data-name="Container">
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 10.5 10.5">
            <path d="M2 5.25L4.5 7.75L8.5 3.25" stroke="#903F00" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
      ) : (
        <Container35 />
      )}
    </motion.div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Background1 />
      <ButtonAdd1 />
    </div>
  );
}

function Container32() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between p-[16px] relative size-full">
        <Heading3Margin1 />
        <Margin1 />
        <Container34 />
      </div>
    </div>
  );
}

function ArticleSide1() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      className="bg-white col-1 justify-self-stretch relative rounded-[8px] row-2 self-start shrink-0 cursor-pointer"
      data-name="Article - Side 2"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
      whileHover={{ y: -3, boxShadow: '0px 0px 12px 2px rgba(0,0,0,0.15)' }}
    >
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container31 />
        <Container32 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_4px_1px_rgba(0,0,0,0.25)]" />
    </motion.div>
  );
}

function Container36() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[2];
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Container">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center p-[8px] relative size-full">
          <div className="h-[324px] relative rounded-[8px] shrink-0 w-full" data-name="image 12">
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
              <img alt="" className="absolute h-[150%] left-0 max-w-none top-[-39.97%] w-full" src={product?.image_url || imgImage12} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Heading8() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[2];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[16px] w-full">
        <p className="leading-[24px]">{product?.name || 'Emerald Broccoli'}</p>
      </div>
    </div>
  );
}

function Heading3Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full" data-name="Heading 3:margin">
      <Heading8 />
    </div>
  );
}

function Container38() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[2];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] w-full">
        <p className="leading-[16px]">{product?.name_cn || '翡翠西兰花'}</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0 w-full" data-name="Margin">
      <Container38 />
    </div>
  );
}

function Background2() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[2];
  const tag = product?.tags?.[0] || 'Zero Preservatives';
  return (
    <div className="bg-[#f4f3f1] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[2px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">{tag}</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p38ac19c0} fill="var(--fill-0, #903F00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function ButtonAdd2() {
  const { isInList } = useRequestList();
  const inList = isInList('Article - Side 3');
  return (
    <motion.div
      className="bg-[#e9e8e5] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[32px] cursor-pointer"
      data-name="Button - Add"
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
    >
      {inList ? (
        <div className="relative shrink-0 size-[10.5px]" data-name="Container">
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 10.5 10.5">
            <path d="M2 5.25L4.5 7.75L8.5 3.25" stroke="#903F00" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
      ) : (
        <Container40 />
      )}
    </motion.div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Background2 />
      <ButtonAdd2 />
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between p-[16px] relative size-full">
        <Heading3Margin2 />
        <Margin2 />
        <Container39 />
      </div>
    </div>
  );
}

function ArticleSide2() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      className="bg-white col-1 justify-self-stretch relative rounded-[8px] row-3 self-start shrink-0 cursor-pointer"
      data-name="Article - Side 3"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.45, delay: 0.16, ease: 'easeOut' }}
      whileHover={{ y: -3, boxShadow: '0px 0px 12px 2px rgba(0,0,0,0.15)' }}
    >
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container36 />
        <Container37 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_4px_1px_rgba(0,0,0,0.25)]" />
    </motion.div>
  );
}

function Container41() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[3];
  return (
    <div className="relative shrink-0 w-full z-[2]" data-name="Container">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center p-[8px] relative size-full">
          <div className="relative shrink-0 size-[324px]" data-name="image 13">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={product?.image_url || imgImage13} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Heading9() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[3];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[16px] w-full">
        <p className="leading-[24px]">{product?.name || 'Fluffy Potato Chips'}</p>
      </div>
    </div>
  );
}

function Heading3Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full" data-name="Heading 3:margin">
      <Heading9 />
    </div>
  );
}

function Container43() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[3];
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] w-full">
        <p className="leading-[16px]">{product?.name_cn || '绵香土豆片'}</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0 w-full" data-name="Margin">
      <Container43 />
    </div>
  );
}

function Background3() {
  const { sideProducts } = useContext(ProductListContext);
  const product = sideProducts[3];
  const tag = product?.tags?.[0] || 'Comfort Classic';
  return (
    <div className="bg-[#f4f3f1] content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[2px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#564338] text-[12px] whitespace-nowrap">
        <p className="leading-[16px]">{tag}</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="relative shrink-0 size-[10.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 10.5">
        <g id="Container">
          <path d={svgPaths.p38ac19c0} fill="var(--fill-0, #903F00)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function ButtonAdd3() {
  const { isInList } = useRequestList();
  const inList = isInList('Article - Side 4');
  return (
    <motion.div
      className="bg-[#e9e8e5] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[32px] cursor-pointer"
      data-name="Button - Add"
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
    >
      {inList ? (
        <div className="relative shrink-0 size-[10.5px]" data-name="Container">
          <svg className="absolute block inset-0 size-full" fill="none" viewBox="0 0 10.5 10.5">
            <path d="M2 5.25L4.5 7.75L8.5 3.25" stroke="#903F00" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
      ) : (
        <Container45 />
      )}
    </motion.div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Background3 />
      <ButtonAdd3 />
    </div>
  );
}

function Container42() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between p-[16px] relative size-full">
        <Heading3Margin3 />
        <Margin3 />
        <Container44 />
      </div>
    </div>
  );
}

function ArticleSide3() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      className="bg-white col-1 justify-self-stretch relative rounded-[8px] row-4 self-start shrink-0"
      data-name="Article - Side 4"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.45, delay: 0.24, ease: 'easeOut' }}
      whileHover={{ y: -3, boxShadow: '0px 0px 12px 2px rgba(0,0,0,0.15)' }}
    >
      <div className="content-stretch flex flex-col isolate items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container41 />
        <Container42 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_4px_1px_rgba(0,0,0,0.25)]" />
    </motion.div>
  );
}

function Container25() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[____466px_466px_466px_466px] relative rounded-[8px] shrink-0 w-full" data-name="Container">
      <ArticleSide />
      <ArticleSide1 />
      <ArticleSide2 />
      <ArticleSide3 />
    </div>
  );
}

function SectionSideDishes() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start pt-[32px] relative shrink-0 w-full" data-name="Section - Side Dishes">
      <HorizontalBorder1 />
      <Container25 />
    </div>
  );
}

function Heading10() {
  return (
    <div className="relative shrink-0" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a1c1a] text-[24px] tracking-[-0.6px] whitespace-nowrap">
          <p className="leading-[32px]">Gift Box Series</p>
        </div>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="relative shrink-0" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[14px] tracking-[1.4px] uppercase whitespace-nowrap">
          
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder2() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  return (
    <motion.div
      ref={ref}
      className="content-stretch flex items-end justify-between pb-[17px] relative shrink-0 w-full"
      data-name="HorizontalBorder"
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div aria-hidden="true" className="absolute border-[rgba(221,193,179,0.2)] border-b border-solid inset-0 pointer-events-none" />
      <Heading10 />
      <Link2 />
    </motion.div>
  );
}

function Container48() {
  return (
    <div className="h-[28.5px] relative shrink-0 w-[30px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 28.5">
        <g id="Container">
          <path d={svgPaths.p366c2dc0} fill="var(--fill-0, #FFF1EB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0" data-name="Margin">
      <Container48 />
    </div>
  );
}

function Heading11() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Heading 3">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#fff1eb] text-[20px] text-center whitespace-nowrap">
        <p className="leading-[28px]">Personalised Customisation</p>
      </div>
    </div>
  );
}

function Heading3Margin4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0" data-name="Heading 3:margin">
      <Heading11 />
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-center pl-[15.88px] pr-[15.89px] relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,241,235,0.8)] text-center w-[226px]">
        <p className="leading-[20px]">{`Build a bespoke gift box tailored to your client's tastes.`}</p>
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[24px] relative shrink-0" data-name="Margin">
      <Container49 />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center pb-[5px] relative shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[rgba(255,241,235,0.3)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#fff1eb] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">Start Customisation</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-center justify-center p-[24px]" data-name="Container">
      <Margin4 />
      <Heading3Margin4 />
      <Margin5 />
      <Button />
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#b45309] col-1 justify-self-stretch overflow-clip relative row-2 self-stretch shrink-0" data-name="Background">
      <div className="absolute bg-size-[67px_100px] bg-top-left inset-0 mix-blend-overlay opacity-10" style={{ backgroundImage: `url('${imgImage}')` }} data-name="Image" />
      <Container47 />
    </div>
  );
}

function Heading12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['PingFang_SC:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white w-full">
        <p className="leading-[32px]">Seasonal Series</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[448px] pb-[8px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.8)] w-full">
        <p className="leading-[20px]">A curated selection of our finest braised meats and premium sides, elegantly packaged for corporate gifting.</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="Button">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#903f00] text-[14px] text-center tracking-[0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">Browse Gift Boxes</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="absolute bottom-px content-stretch flex flex-col gap-[8px] items-start left-px p-[32px] right-px" data-name="Container">
      <Heading12 />
      <Container51 />
      <Button1 />
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#e3e2e0] col-1 justify-self-stretch relative row-1 self-stretch shrink-0" data-name="Background+Border">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute flex inset-[-393.14px_-182.23px_-619.74px_-77.24px] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[hypot(0.805237cqw,99.8321cqh)] rotate-[-0.21deg] w-[hypot(99.1948cqw,-0.167929cqh)]">
            <div className="relative size-full" data-name="image 14">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage14} />
            </div>
          </div>
        </div>
        <div className="absolute bg-gradient-to-t from-[rgba(0,0,0,0.8)] inset-px to-[rgba(0,0,0,0)] via-1/2 via-[rgba(0,0,0,0.3)]" data-name="Gradient" />
        <Container50 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(221,193,179,0.2)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container46() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  return (
    <motion.div
      ref={ref}
      className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(1,minmax(0,1fr))] grid-rows-[__300px_300px] h-[624px] relative shrink-0 w-full"
      data-name="Container"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <Background4 />
      <BackgroundBorder />
    </motion.div>
  );
}

function SectionGiftBoxesBentoGrid() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start pt-[32px] relative shrink-0 w-full" data-name="Section - Gift Boxes Bento Grid">
      <HorizontalBorder2 />
      <Container46 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[64px] h-full items-start min-w-px relative" data-name="Container">
      <Container1 />
      <SectionMainCourses />
      <SectionSideDishes />
      <SectionGiftBoxesBentoGrid />
    </div>
  );
}

function Main() {
  return (
    <div className="h-[4627px] max-w-[1280px] relative shrink-0 w-full" data-name="Main">
      <div className="flex flex-row justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center max-w-[inherit] pb-[128px] pt-[96px] px-[24px] relative size-full">
          <Container />
        </div>
      </div>
    </div>
  );
}

function Margin6() {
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

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(86,67,56,0.6)] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[normal]">theme</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[48px] top-[calc(50%+0.5px)]" data-name="Link">
      <Margin6 />
      <Container52 />
    </div>
  );
}

function Margin7() {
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

function Container53() {
  return (
    <div className="content-stretch flex flex-col h-[17.273px] items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] h-[17.273px] justify-center leading-[0] not-italic relative shrink-0 text-[#b45309] text-[12px] tracking-[0.5px] uppercase w-[34.545px]">
        <p className="leading-[17px]">SORT</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="content-stretch flex flex-col gap-[0.364px] h-[33.636px] items-center justify-center relative" data-name="Link">
      <Margin7 />
      <Container53 />
    </div>
  );
}

function Margin8() {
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

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(86,67,56,0.6)] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">REQUEST</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[220px] top-[calc(50%-0.5px)]" data-name="Link">
      <Margin8 />
      <Container54 />
    </div>
  );
}

function Margin9() {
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

function Container55() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['PingFang_SC:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#988c84] text-[12px] tracking-[0.5px] uppercase whitespace-nowrap">
        <p className="leading-[17px]">ME</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-center justify-center left-[322px] top-[calc(50%-0.5px)]" data-name="Link">
      <Margin9 />
      <Container55 />
    </div>
  );
}

function BottomNavBarMobile() {
  return (
    <div className="backdrop-blur-[8px] bg-[rgba(250,249,246,0.9)] h-[80px] relative shrink-0 w-[390px]" data-name="BottomNavBar (Mobile)">
      <div aria-hidden="true" className="absolute border-[rgba(180,83,9,0.1)] border-solid border-t inset-0 pointer-events-none shadow-[0px_-4px_20px_0px_rgba(86,67,56,0.05)]" />
      <Link3 />
      <div className="-translate-y-1/2 absolute flex h-[37px] items-center justify-center left-[135px] top-[calc(50%+1.5px)] w-[38px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "40" } as React.CSSProperties}>
        <div className="flex-none scale-x-[110.00000000000001%] scale-y-[110.00000000000001%]">
          <Link4 />
        </div>
      </div>
      <Link5 />
      <Link6 />
    </div>
  );
}

function Container56() {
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

function Button2() {
  return (
    <div className="content-stretch flex items-center justify-center relative size-[40px]" data-name="Button">
      <Container56 />
    </div>
  );
}

function ButtonCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center py-[13px] relative shrink-0" data-name="Button:css-transform">
      <div className="flex items-center justify-center relative shrink-0 size-[38px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Button2 />
        </div>
      </div>
    </div>
  );
}

function Container57() {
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

function Background5() {
  return (
    <div className="bg-[#e9e8e5] content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] size-[40px]" data-name="Background">
      <GlobalBuyerProfile />
    </div>
  );
}

function BackgroundCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start justify-center py-[13px] relative shrink-0" data-name="Background:css-transform">
      <div className="flex items-center justify-center relative shrink-0 size-[38px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Background5 />
        </div>
      </div>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="absolute backdrop-blur-[12px] bg-[#903f00] content-stretch flex h-[64px] items-center justify-between left-0 pl-[25px] pr-[25.02px] top-0 w-[390px]" data-name="Header - TopAppBar">
      <ButtonCssTransform />
      <Container57 />
      <BackgroundCssTransform />
    </div>
  );
}

export default function Component() {
  const { products: mainProducts } = useProductsByCategory('main');
  const { products: sideProducts } = useProductsByCategory('side');
  return (
    <ProductListContext.Provider value={{ mainProducts, sideProducts }}>
      <div className="content-stretch flex flex-col items-start relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 249, 246) 0%, rgb(250, 249, 246) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="产品列表">
        <Main />
        <BottomNavBarMobile />
        <HeaderTopAppBar />
      </div>
    </ProductListContext.Provider>
  );
}