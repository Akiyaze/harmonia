import React, { useEffect, useState, useCallback } from 'react';
import { RouterProvider, createBrowserRouter, Outlet, useLocation, useNavigate } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Toaster, toast } from 'sonner';
import { supabase } from '../lib/supabaseClient';
import { RequestListProvider, useRequestList } from '../lib/RequestListContext';
import { MAX_COUNT_PER_ITEM } from '../lib/RequestListContext';
import type { RequestListItem } from '../lib/types';

import MarketSelection from '../imports/MarketSelection-1/MarketSelection-2-578';
import ProductList from '../imports/产品列表/产品列表';
import RequestList from '../imports/样本申请清单/样本申请清单';
import MyPass from '../imports/我的通行证/我的通行证';
import ProductDetailBeef from '../imports/ProductDetail-6/ProductDetail-2-1209';
import ProductDetailLotus from '../imports/ProductDetail-1-1/ProductDetail-2-1214';
import ProductDetailBean from '../imports/ProductDetail-2-1/ProductDetail-2-1219';
import ProductDetailBroccoli from '../imports/ProductDetail-3-1/ProductDetail-2-1224';
import ProductDetailPigEars from '../imports/ProductDetail-4-1/ProductDetail-2-1229';
import ProductDetailMeatSlices from '../imports/ProductDetail-5-1/ProductDetail-2-1234';
import SampleRequestForm from '../imports/SampleRequestForm-1/SampleRequestForm-2-431';
import TastingPass from '../imports/TastingPass-1/TastingPass-2-583';

const SLUG_MAP: Record<string, string> = {
  'Article - Item 1': 'beef-shank',
  'Article - Item 2': 'pig-ears',
  'Article - Item 3': 'meat-slices',
  'Article - Side 1': 'lotus-root',
  'Article - Side 2': 'green-bean',
  'Article - Side 3': 'broccoli',
};

const PATH_TO_ARTICLE: Record<string, string> = {
  '/product/beef-shank': 'Article - Item 1',
  '/product/pig-ears': 'Article - Item 2',
  '/product/meat-slices': 'Article - Item 3',
  '/product/lotus-root': 'Article - Side 1',
  '/product/green-bean': 'Article - Side 2',
  '/product/broccoli': 'Article - Side 3',
};

function extractItemFromArticle(article: Element): { id: string; name: string; desc: string; image: string; slug: string } | null {
  const id = article.getAttribute('data-name') || '';
  if (!id) return null;

  const ps = article.querySelectorAll('p');
  const name = ps[0]?.textContent?.trim() || '未知商品';
  const desc = ps[1]?.textContent?.trim() || '';
  const imgEl = article.querySelector('img') as HTMLImageElement;
  const image = imgEl?.src || '/fallback-img.png';
  const slug = SLUG_MAP[id] || '';

  return { id, name, desc, image, slug };
}

function extractItemFromDetail(): { id: string; name: string; desc: string; image: string; slug: string } | null {
  const articleId = PATH_TO_ARTICLE[window.location.pathname];
  if (!articleId) return null;

  const heading1 = document.querySelector('[data-name="Heading 1"] p');
  const name = heading1?.textContent?.trim() || '未知商品';

  const descElems = document.querySelectorAll('[data-name="Header Section"] [data-name="Container"] p');
  const desc = descElems.length > 0 ? (descElems[0].textContent?.trim().replace(/^\(|\)$/g, '') || '') : '';

  const imgEl = document.querySelector('[data-name="Main Image Card"] img') as HTMLImageElement;
  const image = imgEl?.src || '/fallback-img.png';
  const slug = SLUG_MAP[articleId] || '';

  return { id: articleId, name, desc, image, slug };
}

function RootLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { items, addItem, isInList, getItem, clearAll } = useRequestList();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      let current = e.target as HTMLElement | null;

      while (current && current !== document.body) {
        const dataName = current.getAttribute('data-name');
        const text = current.textContent?.trim().toLowerCase() || '';

        if (dataName) {
          if (dataName === 'Link') {
            if (text.includes('theme')) { e.preventDefault(); e.stopPropagation(); navigate('/', { state: { direction: 'instant' } }); return; }
            if (text.includes('sort')) { e.preventDefault(); e.stopPropagation(); navigate('/products', { state: { direction: 'instant' } }); return; }
            if (text.includes('request')) { e.preventDefault(); e.stopPropagation(); navigate('/request', { state: { direction: 'instant' } }); return; }
            if (text.includes('me')) { e.preventDefault(); e.stopPropagation(); navigate('/me', { state: { direction: 'instant' } }); return; }
            if (text.includes('return to the previous step')) { e.preventDefault(); e.stopPropagation(); navigate(-1); return; }
          }

          if (dataName.startsWith('Link - Market Card')) {
            e.preventDefault(); e.stopPropagation();
            navigate('/products');
            return;
          }

          if (dataName === 'Button - Add to request' || dataName === 'Button - Add') {
            e.preventDefault(); e.stopPropagation();

            const article = current.closest('[data-name^="Article - "]');
            if (article) {
              const extracted = extractItemFromArticle(article);
              if (extracted) {
                const existing = getItem(extracted.id);
                if (existing && existing.count >= MAX_COUNT_PER_ITEM) {
                  toast.error('该样品单次最多申请 ' + MAX_COUNT_PER_ITEM + ' 个');
                  return;
                }
                addItem(extracted);
                toast.success('已成功加入申请清单');
              }
            }

            navigate('/request', { state: { direction: 'instant' } });
            return;
          }

          if (dataName === 'Article - Item 1') { e.preventDefault(); e.stopPropagation(); navigate('/product/beef-shank'); return; }
          if (dataName === 'Article - Item 2') { e.preventDefault(); e.stopPropagation(); navigate('/product/pig-ears'); return; }
          if (dataName === 'Article - Item 3') { e.preventDefault(); e.stopPropagation(); navigate('/product/meat-slices'); return; }
          if (dataName === 'Article - Side 1') { e.preventDefault(); e.stopPropagation(); navigate('/product/lotus-root'); return; }
          if (dataName === 'Article - Side 2') { e.preventDefault(); e.stopPropagation(); navigate('/product/green-bean'); return; }
          if (dataName === 'Article - Side 3') { e.preventDefault(); e.stopPropagation(); navigate('/product/broccoli'); return; }

          if (dataName === 'Appointment Card') {
            e.preventDefault(); e.stopPropagation();
            if (text.includes('amber')) { navigate('/product/meat-slices'); return; }
            if (text.includes('lotus')) { navigate('/product/lotus-root'); return; }
            navigate('/product/beef-shank');
            return;
          }

          if (dataName === 'Button') {
            if (text.includes('add to list') || text.includes('added')) {
              e.preventDefault();
              e.stopPropagation();

              const article = current.closest('[data-name^="Article - "]');
              let extracted: { id: string; name: string; desc: string; image: string; slug: string } | null = null;

              if (article) {
                extracted = extractItemFromArticle(article);
              } else {
                extracted = extractItemFromDetail();
              }

              if (extracted) {
                const existing = getItem(extracted.id);
                if (existing && existing.count >= MAX_COUNT_PER_ITEM) {
                  toast.error('该样品单次最多申请 ' + MAX_COUNT_PER_ITEM + ' 个');
                  return;
                }
                addItem(extracted);
                toast.success('已成功加入申请清单');
              }

              navigate('/request', { state: { direction: 'instant' } });
              return;
            }
            if (text.includes('continue selecting samples')) { e.preventDefault(); e.stopPropagation(); navigate('/products'); return; }
            if (text === 'continue') {
              e.preventDefault();
              e.stopPropagation();
              if (location.pathname === '/request') {
                navigate('/request/form');
              } else {
                navigate('/me');
              }
              return;
            }
            if (text.includes('submit')) {
              e.preventDefault();
              e.stopPropagation();

              const formEl = (e.target as HTMLElement).closest('form') || document.querySelector('form');
              const formInputs = formEl ? formEl.querySelectorAll('input[required], select[required]') : document.querySelectorAll('input[required]');
              let isValid = true;
              formInputs.forEach((input: any) => {
                if (!input.value.trim()) {
                  isValid = false;
                  input.style.borderBottom = '1px solid #ef4444';
                } else {
                  input.style.borderBottom = '';
                }
              });

              if (!isValid) {
                toast.error('Please fill in all required fields');
                return;
              }

              const companyName = (formEl?.querySelector('input[placeholder*="Prosperity"]') as HTMLInputElement)?.value || '';
              const contactName = (formEl?.querySelector('input[placeholder*="Surname"]') as HTMLInputElement)?.value || '';
              const businessType = (formEl?.querySelector('select') as HTMLSelectElement)?.value || '';
              const email = (formEl?.querySelector('input[type="email"]') as HTMLInputElement)?.value || '';
              const phone = (formEl?.querySelector('input[type="tel"]') as HTMLInputElement)?.value || '';
              const requireQuotation = formEl?.querySelector('[data-name="Section 3: Preferences"]')?.getAttribute('data-checked') === 'true';

              (async () => {
                try {
                  const { data: requestData, error: requestError } = await supabase
                    .from('sample_requests')
                    .insert({
                      company_name: companyName,
                      contact_name: contactName,
                      business_type: businessType,
                      email,
                      phone,
                      require_quotation: requireQuotation,
                      status: 'pending',
                    })
                    .select()
                    .single();

                  if (requestError) throw requestError;

                  if (requestData && items.length > 0) {
                    const itemsToInsert = items.map((item: RequestListItem) => ({
                      request_id: requestData.id,
                      product_id: item.productId || null,
                      count: item.count,
                    }));

                    const { error: itemsError } = await supabase
                      .from('sample_request_items')
                      .insert(itemsToInsert);

                    if (itemsError) console.error('Failed to save request items:', itemsError);
                  }

                  clearAll();
                  navigate('/request/success');
                } catch (err) {
                  console.error('Failed to submit request:', err);
                  toast.error('Submission failed, please try again');
                }
              })();
              return;
            }
            if (text === 'completed' || text.includes('back to market')) {
              e.preventDefault();
              e.stopPropagation();
              navigate('/', { state: { direction: 'back' } });
              return;
            }
          }

          if (dataName === 'Frame' && location.pathname.startsWith('/product')) {
            e.preventDefault(); e.stopPropagation();
            navigate(-1);
            return;
          }
        }
        current = current.parentElement;
      }
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [navigate, location, addItem, getItem, clearAll, items]);

  useEffect(() => {
    const pathMap: Record<string, string> = {
      'Article - Item 1': '/product/beef-shank',
      'Article - Item 2': '/product/pig-ears',
      'Article - Item 3': '/product/meat-slices',
      'Article - Side 1': '/product/lotus-root',
      'Article - Side 2': '/product/green-bean',
      'Article - Side 3': '/product/broccoli',
    };

    items.forEach((item) => {
      const article = document.querySelector(`[data-name="${item.id}"]`);
      if (article) {
        const buttons = Array.from(article.querySelectorAll('[data-name="Button - Add to request"], [data-name="Button - Add"]'));
        buttons.forEach((button) => {
          const svgEl = button.querySelector('svg');
          if (svgEl) {
            const checkPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            checkPath.setAttribute('d', 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z');
            checkPath.setAttribute('fill', 'white');
            svgEl.innerHTML = '';
            svgEl.appendChild(checkPath);
          }
        });
      }

      if (location.pathname === pathMap[item.id]) {
        const allButtons = Array.from(document.querySelectorAll('[data-name="Button"]'));
        const button = allButtons.find((b) => {
          const t = b.textContent?.trim().toLowerCase() || '';
          return t.includes('add to list') || t.includes('added');
        });

        if (button) {
          const textElement = button.querySelector('p');
          if (textElement) {
            textElement.textContent = 'Added';
          }
        }
      }
    });
  }, [location.pathname, items]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#ececec] text-black font-sans">
      <div className="w-full h-[100dvh] sm:w-[390px] sm:h-[844px] bg-[#FAF9F6] overflow-hidden relative shadow-2xl flex flex-col mx-auto my-auto sm:ring-1 sm:ring-black/5">
        <Toaster position="top-center" />
        <AnimatePresence mode="wait" custom={location.state?.direction} initial={false}>
          <motion.div
            key={location.pathname}
            custom={location.state?.direction}
            variants={{
              initial: (direction?: string) => {
                if (direction === 'instant') return { opacity: 1, x: 0 };
                return { opacity: 0, x: direction === 'back' ? '-100%' : '100%' };
              },
              animate: { opacity: 1, x: 0 },
              exit: (direction?: string) => {
                if (direction === 'instant') return { opacity: 1, x: 0 };
                return { opacity: 0, x: direction === 'back' ? '30%' : '-30%' };
              }
            }}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{
              duration: location.state?.direction === 'instant' ? 0 : 0.3,
              ease: 'easeInOut'
            }}
            className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[#FAF9F6]"
            id="scroll-container"
          >
            <Outlet context={{ items }} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <MarketSelection /> },
      { path: 'products', element: <ProductList /> },
      { path: 'request', element: <RequestList /> },
      { path: 'request/form', element: <SampleRequestForm /> },
      { path: 'request/success', element: <TastingPass /> },
      { path: 'me', element: <MyPass /> },
      { path: 'product/beef-shank', element: <ProductDetailBeef /> },
      { path: 'product/lotus-root', element: <ProductDetailLotus /> },
      { path: 'product/green-bean', element: <ProductDetailBean /> },
      { path: 'product/broccoli', element: <ProductDetailBroccoli /> },
      { path: 'product/pig-ears', element: <ProductDetailPigEars /> },
      { path: 'product/meat-slices', element: <ProductDetailMeatSlices /> },
    ]
  }
]);

export default function App() {
  return (
    <RequestListProvider>
      <RouterProvider router={router} />
    </RequestListProvider>
  );
}
