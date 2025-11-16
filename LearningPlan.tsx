
import React from 'react';
import type { LearningPlanData } from '../types';
import { Quiz } from './Quiz';
import { GoogleIcon } from './icons/GoogleIcon';

const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    const parseInline = (text: string) => {
        const segments = text.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`)/g);
        return segments.map((segment, i) => {
            if (segment.startsWith('**') && segment.endsWith('**')) {
                return <strong key={i}>{segment.slice(2, -2)}</strong>;
            }
            if (segment.startsWith('*') && segment.endsWith('*')) {
                return <em key={i}>{segment.slice(1, -1)}</em>;
            }
            if (segment.startsWith('`') && segment.endsWith('`')) {
                return <code key={i} className="bg-base-200 text-primary-focus font-mono text-sm py-0.5 px-1.5 rounded">{segment.slice(1, -1)}</code>;
            }
            return segment;
        });
    };

    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeBlockLang = '';
    let codeBlockContent: string[] = [];
    let listItems: string[] = [];

    const flushList = () => {
        if (listItems.length > 0) {
            elements.push(
                <ul key={`ul-${elements.length}`} className="list-disc pl-6 my-4 space-y-2">
                    {listItems.map((item, i) => <li key={i} className="leading-relaxed">{parseInline(item)}</li>)}
                </ul>
            );
            listItems = [];
        }
    };

    lines.forEach((line, index) => {
        if (line.trim().startsWith('```')) {
            flushList();
            if (inCodeBlock) {
                elements.push(
                    <div key={`pre-${index}`} className="bg-neutral text-neutral-content rounded-lg my-6 overflow-hidden shadow-sm">
                        <div className="bg-neutral-focus text-xs text-neutral-content/60 px-4 py-2 font-mono">{codeBlockLang || 'code'}</div>
                        <pre className="p-4 overflow-x-auto text-sm">
                            <code className="font-mono">{codeBlockContent.join('\n')}</code>
                        </pre>
                    </div>
                );
                codeBlockContent = [];
                codeBlockLang = '';
            } else {
                codeBlockLang = line.trim().substring(3);
            }
            inCodeBlock = !inCodeBlock;
            return;
        }

        if (inCodeBlock) {
            codeBlockContent.push(line);
            return;
        }

        if (line.startsWith('# ')) {
            flushList();
            elements.push(<h1 key={index} className="text-4xl font-bold mt-8 mb-4 border-b pb-3">{parseInline(line.substring(2))}</h1>);
        } else if (line.startsWith('## ')) {
            flushList();
            elements.push(<h2 key={index} className="text-3xl font-bold mt-8 mb-4">{parseInline(line.substring(3))}</h2>);
        } else if (line.startsWith('### ')) {
            flushList();
            elements.push(<h3 key={index} className="text-2xl font-bold mt-6 mb-3">{parseInline(line.substring(4))}</h3>);
        } else if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
            listItems.push(line.trim().substring(2));
        } else if (line.trim() === '') {
            flushList();
        } else {
            flushList();
            elements.push(<p key={index} className="my-4 leading-relaxed">{parseInline(line)}</p>);
        }
    });
    
    flushList(); 
    if (inCodeBlock && codeBlockContent.length > 0) {
         elements.push(
            <div key="pre-final" className="bg-neutral text-neutral-content rounded-lg my-6 overflow-hidden shadow-sm">
                <div className="bg-neutral-focus text-xs text-neutral-content/60 px-4 py-2 font-mono">{codeBlockLang || 'code'}</div>
                <pre className="p-4 overflow-x-auto text-sm">
                    <code className="font-mono">{codeBlockContent.join('\n')}</code>
                </pre>
            </div>
        );
    }

    return <div className="prose prose-lg max-w-none text-base-content">{elements}</div>;
};


interface LearningPlanProps {
  plan: LearningPlanData;
}

export const LearningPlan: React.FC<LearningPlanProps> = ({ plan }) => {
  return (
    <div className="space-y-10">
      <div className="bg-white p-8 sm:p-10 rounded-xl shadow-subtle border border-base-200/50">
          <h2 className="text-3xl font-bold mb-6 text-base-content flex items-center gap-3">
            <span className="text-2xl">📚</span> Explanation
          </h2>
          <MarkdownRenderer content={plan.explanation} />
      </div>

      <div className="bg-white p-8 sm:p-10 rounded-xl shadow-subtle border border-base-200/50">
        <h2 className="text-3xl font-bold mb-6 text-base-content flex items-center gap-3">
          <span className="text-2xl">💡</span> Examples
        </h2>
        <MarkdownRenderer content={plan.examples} />
      </div>

      <div className="bg-white p-8 sm:p-10 rounded-xl shadow-subtle border border-base-200/50">
        <h2 className="text-3xl font-bold mb-8 text-base-content flex items-center gap-3">
            <span className="text-2xl">🧠</span> Knowledge Check
        </h2>
        <Quiz questions={plan.quiz} />
      </div>

       <div className="flex items-center justify-center pt-4 text-sm text-base-300">
          <GoogleIcon className="w-4 h-4 mr-2"/>
          <span>Content may be supplemented by Google Search for accuracy and timeliness.</span>
       </div>
    </div>
  );
};
