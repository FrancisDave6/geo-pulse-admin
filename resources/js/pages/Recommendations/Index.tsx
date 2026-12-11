import { Head, Link } from '@inertiajs/react';
import { FlaskConical, Sprout } from 'lucide-react';
import EmptyState from '@/components/EmptyState';
import Pagination from '@/components/Pagination';
import AdminLayout from '@/layouts/AdminLayout';
import { formatDateTime, formatNumber } from '@/lib/formatters';
import type { CropPrediction, FertilizerPrediction, Paginated } from '@/types';

type Props = {
    tab: 'crop' | 'fertilizer';
    cropPredictions: Paginated<CropPrediction>;
    fertilizerPredictions: Paginated<FertilizerPrediction>;
};
export default function Recommendations({
    tab,
    cropPredictions,
    fertilizerPredictions,
}: Props) {
    const crop = tab === 'crop';
    const rows = crop ? cropPredictions.data : fertilizerPredictions.data;

    return (
        <AdminLayout>
            <Head title="Recommendations" />
            <div className="mx-auto max-w-[1540px] space-y-6 px-5 py-6 sm:px-7 lg:px-10 lg:py-9">
                <section>
                    <p className="text-xs font-bold tracking-[.16em] text-emerald-700 uppercase">
                        ML review queue
                    </p>
                    <h1 className="mt-2 text-3xl font-bold text-slate-950">
                        Recommendations
                    </h1>
                    <p className="mt-2 text-sm text-slate-600">
                        Review generated decision-support results and their
                        source context. Model confidence is informative, not a
                        guarantee of agricultural outcomes.
                    </p>
                </section>
                <div className="flex gap-2 border-b border-slate-200">
                    <Link
                        href="/recommendations?tab=crop"
                        className={`px-4 py-3 text-sm font-bold ${crop ? 'border-b-2 border-emerald-700 text-emerald-800' : 'text-slate-500'}`}
                    >
                        Crop recommendations
                    </Link>
                    <Link
                        href="/recommendations?tab=fertilizer"
                        className={`px-4 py-3 text-sm font-bold ${!crop ? 'border-b-2 border-emerald-700 text-emerald-800' : 'text-slate-500'}`}
                    >
                        Fertilizer recommendations
                    </Link>
                </div>
                <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                    {rows.length === 0 ? (
                        <EmptyState
                            icon={crop ? Sprout : FlaskConical}
                            title="No generated recommendations"
                            description="Recommendations appear here when the ML service synchronizes prediction records."
                        />
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[800px] text-left text-sm">
                                <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                                    <tr>
                                        <th className="px-5 py-4">Result</th>
                                        <th className="px-5 py-4">
                                            Farm / sensor
                                        </th>
                                        <th className="px-5 py-4">
                                            Model confidence
                                        </th>
                                        <th className="px-5 py-4">Model</th>
                                        <th className="px-5 py-4">Generated</th>
                                        <th className="px-5 py-4"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {crop
                                        ? cropPredictions.data.map((p) => (
                                              <tr key={p.id}>
                                                  <td className="px-5 py-4 font-semibold">
                                                      {p.best_crop}
                                                  </td>
                                                  <td className="px-5 py-4">
                                                      {p.farm?.farm_name ??
                                                          'No farm'}
                                                      <p className="text-xs text-slate-500">
                                                          {p.sensor_device
                                                              ?.sensor_code ??
                                                              'No sensor'}
                                                      </p>
                                                  </td>
                                                  <td className="px-5 py-4">
                                                      {formatNumber(
                                                          p.confidence_score ??
                                                              null,
                                                          2,
                                                      )}
                                                  </td>
                                                  <td className="px-5 py-4">
                                                      {p.model_name ??
                                                          'Not recorded'}
                                                      <p className="text-xs text-slate-500">
                                                          {p.model_version ??
                                                              ''}
                                                      </p>
                                                  </td>
                                                  <td className="px-5 py-4">
                                                      {formatDateTime(
                                                          p.created_at,
                                                      )}
                                                  </td>
                                                  <td className="px-5 py-4">
                                                      <Link
                                                          className="font-semibold text-emerald-800"
                                                          href={`/crop-predictions/${p.id}`}
                                                      >
                                                          View
                                                      </Link>
                                                  </td>
                                              </tr>
                                          ))
                                        : fertilizerPredictions.data.map(
                                              (p) => (
                                                  <tr key={p.id}>
                                                      <td className="px-5 py-4 font-semibold">
                                                          {p.best_fertilizer ??
                                                              'Not specified'}
                                                          <p className="text-xs font-normal text-slate-500">
                                                              {p.best_crop ??
                                                                  p
                                                                      .crop_prediction
                                                                      ?.best_crop ??
                                                                  ''}
                                                          </p>
                                                      </td>
                                                      <td className="px-5 py-4">
                                                          {p.farm?.farm_name ??
                                                              'No farm'}
                                                          <p className="text-xs text-slate-500">
                                                              {p.sensor_device
                                                                  ?.sensor_code ??
                                                                  'No sensor'}
                                                          </p>
                                                      </td>
                                                      <td className="px-5 py-4">
                                                          {formatNumber(
                                                              p.confidence_score ??
                                                                  null,
                                                              2,
                                                          )}
                                                      </td>
                                                      <td className="px-5 py-4">
                                                          {p.model_name ??
                                                              'Not recorded'}
                                                          <p className="text-xs text-slate-500">
                                                              {p.model_version ??
                                                                  ''}
                                                          </p>
                                                      </td>
                                                      <td className="px-5 py-4">
                                                          {formatDateTime(
                                                              p.created_at,
                                                          )}
                                                      </td>
                                                      <td className="px-5 py-4">
                                                          <Link
                                                              className="font-semibold text-emerald-800"
                                                              href={`/fertilizer-predictions/${p.id}`}
                                                          >
                                                              View
                                                          </Link>
                                                      </td>
                                                  </tr>
                                              ),
                                          )}
                                </tbody>
                            </table>
                        </div>
                    )}
                    <Pagination
                        paginator={
                            crop
                                ? cropPredictions
                                : (fertilizerPredictions as unknown as Paginated<CropPrediction>)
                        }
                    />
                </section>
            </div>
        </AdminLayout>
    );
}
