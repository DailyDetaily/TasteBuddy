import React, { useEffect, useState } from 'react';
import type { RealMenuRecommendationCardData } from '../components/analysis/RealMenuRecommendationCard';
import type { PreferenceIntakeProfile } from '../constants/preferenceIntakeData';
import type { TasteSurveySubmission } from '../types/tasteSurvey';
import type { DiningPageExternalFeedbackSubmission } from './DiningPage';
import type { TasteMeasurementSnapshot } from '../constants/tasteMeasurementData';
import SectionCard from '../components/SectionCard';
import { TasteChangeEvidencePage, type TasteChangeSeries } from './TasteChangePage';
import { useNativePalateData } from '../lib/gastronomy/useNativeAnalysis';
const NativeAnalysisOverview = React.lazy(() => import('../components/analysis-native/NativeAnalysisOverview'));
const TastePerceptionCards = React.lazy(() => import('../components/analysis/TastePerceptionCards'));

interface AnalysisPageProps {
  onRootViewChange?: (isRoot: boolean) => void;
  nativeOwnerID?: string;
  preferenceProfile?: PreferenceIntakeProfile | null;
  preferenceUserID?: string;
  onEditPreferences?: () => void;
  onOpenTasteChange?: (series: TasteChangeSeries[]) => void;
  surveyHistory?: readonly TasteSurveySubmission[];
  feedbackSubmissions?: readonly DiningPageExternalFeedbackSubmission[];
  isActive?: boolean;
  measurementSnapshot: TasteMeasurementSnapshot;
  onStartMeasurement: () => void;
  onOpenNotifications?: () => void;
  onOpenMenu?: () => void;
  onOpenRestaurantDetail?: (menu: RealMenuRecommendationCardData) => void;
  hasUnreadNotifications?: boolean;
}

export default function AnalysisPage(props: AnalysisPageProps) {
  const [changeSeries, setChangeSeries] = useState<TasteChangeSeries[] | null>(null);
  const [analysisIsRoot, setAnalysisIsRoot] = useState(true);
  // The legacy preference form names its guest owner "local-owner"; native journals use "guest".
  const journalOwner = props.nativeOwnerID ?? (props.preferenceUserID === 'local-owner' ? 'guest' : props.preferenceUserID ?? 'guest');
  const nativeData = useNativePalateData(journalOwner, props.isActive ?? true);
  useEffect(() => { setChangeSeries(null); setAnalysisIsRoot(true); }, [journalOwner]);
  useEffect(() => {
    props.onRootViewChange?.(changeSeries === null && analysisIsRoot);
    return () => props.onRootViewChange?.(true);
  }, [changeSeries, analysisIsRoot, props.onRootViewChange]);
  if (changeSeries !== null) return <TasteChangeEvidencePage series={changeSeries} onBack={() => setChangeSeries(null)} onOpenMenu={props.onOpenMenu} />;
  return <main className="flex h-full flex-col gap-5 overflow-y-auto bg-[var(--tb-color-bg-page)] px-5 pt-2 pb-[72px]">
    {nativeData.journal.archive && nativeData.journal.error && <div role="status" className="text-[12px] leading-relaxed text-[var(--tb-color-text-hint)]">
      이 기기 기록 기준 · {nativeData.journal.error}
      <button type="button" className="ml-2 min-h-11 underline" onClick={nativeData.journal.retry}>백업 다시 시도</button>
    </div>}
    <React.Suspense fallback={<SectionCard><p role="status">기록을 다시 읽고 있어요</p></SectionCard>}>
      <NativeAnalysisOverview key={journalOwner} owner={journalOwner} data={nativeData} active={props.isActive ?? true} onRootViewChange={setAnalysisIsRoot}/>
      <TastePerceptionCards key={`perception:${journalOwner}`} {...props} nativeData={nativeData} nativeOwnerID={journalOwner} onOpenTasteChange={setChangeSeries} />
    </React.Suspense>
  </main>;
}
