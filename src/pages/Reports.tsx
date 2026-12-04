import { useCompany } from '../auth/CompanyProvider'
import { SkeletonTable } from '../components/LoadingSkeleton'
import TransactionReport from '../components/TransactionReport'

export default function Reports() {
  const { company, role, loading: companyLoading, error: companyError, ambiguous, canViewReports, canViewFinance } =
    useCompany()

  if (!companyLoading && role && !canViewReports) {
    return (
      <div>
        <div className="page-head">
          <h1>التقارير</h1>
        </div>
        <div className="card">
          <p className="empty">لا تملك صلاحية عرض التقارير.</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>التقارير</h1>
          <p className="page-sub">المعاملات</p>
        </div>
      </div>

      {companyError && <div className="alert alert-error">{companyError}</div>}

      {companyLoading ? (
        <SkeletonTable headers={['التاريخ', 'العميل', 'الجوال', 'الخدمة', 'قيمة المعاملة', 'نسبة المكتب', 'الإجمالي', 'الحالة']} />
      ) : !company ? (
        <div className="empty">
          {ambiguous ? 'يوجد أكثر من شركة لهذا الحساب ولم تُحدَّد الشركة النشطة.' : 'لا توجد شركة نشطة لهذا الحساب.'}
        </div>
      ) : (
        <TransactionReport canViewFinance={canViewFinance} />
      )}
    </div>
  )
}
