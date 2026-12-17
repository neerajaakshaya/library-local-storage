import { useLibrary } from '../context/LibraryContext';
import { LoanStatus } from '../types/library';

export function BorrowingHistory() {
  const { setMobileNavOpen, loans, activeLoans, totalFine, renewLoan, returnLoan, openBookDetail } =
    useLibrary();

  const getStatusBadgeStyle = (status: LoanStatus) => {
    switch (status) {
      case 'Overdue':
        return 'bg-light-error-container text-light-on-error-container';
      case 'Due Soon':
        return 'bg-warning-container text-on-warning-container';
      case 'Borrowed':
        return 'bg-light-secondary-container text-light-on-secondary-container';
      case 'Returned':
        return 'bg-success-container text-on-success-container';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-light-background border-b border-light-outline-variant px-gutter-md sm:px-gutter-lg py-gutter-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              className="lg:hidden p-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface cursor-pointer"
              aria-label="Open navigation"
              onClick={() => setMobileNavOpen(true)}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                menu
              </span>
            </button>
            <div className="flex flex-col min-w-0">
              <h1 className="font-headline text-headline-md text-light-on-surface truncate">
                Borrowing History
              </h1>
              <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                Issued volumes, return dates, and fine ledger (₹)
              </p>
            </div>
          </div>

          <span
            className={`font-mono text-mono-md px-gutter-md py-gutter-xs rounded-full tabular-nums whitespace-nowrap shrink-0 ${
              totalFine > 0
                ? 'bg-light-error-container text-light-on-error-container'
                : 'bg-success-container text-on-success-container'
            }`}
          >
            Total Fine: ₹{totalFine}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md sm:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg">
        {/* Summary Cards */}
        <section aria-label="Loan Summary" className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch">
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Total Loans (2026)
            </span>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {loans.length}
            </p>
          </article>

          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Active Borrowings
            </span>
            <p className="font-headline text-headline-lg text-light-primary tabular-nums">
              {activeLoans.length}
            </p>
          </article>

          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Outstanding Fine
            </span>
            <p
              className={`font-headline text-headline-lg tabular-nums ${
                totalFine > 0 ? 'text-light-error' : 'text-light-on-surface'
              }`}
            >
              ₹{totalFine}
            </p>
          </article>
        </section>

        {/* Borrowing Ledger Table */}
        <section aria-label="Borrowing Records Table" className="w-full overflow-x-auto">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Book Details
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Issue Date
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Due Date
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Return Status
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm text-right">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Fine (₹)
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm text-right">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      Actions
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {loans.map((loan) => {
                  const isOverdue = loan.status === 'Overdue';
                  const isActive = loan.status !== 'Returned';

                  return (
                    <tr
                      key={loan.id}
                      className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                    >
                      <td className="px-gutter-md py-gutter-md">
                        <button
                          type="button"
                          onClick={() => openBookDetail(loan.bookId)}
                          className="flex flex-col text-left cursor-pointer group"
                        >
                          <span className="font-title text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                            {loan.title}
                          </span>
                          <span className="font-body text-body-sm text-light-on-surface-variant">
                            {loan.author} • {loan.language}
                          </span>
                        </button>
                      </td>
                      <td className="px-gutter-md py-gutter-md">
                        <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                          {loan.issueDate}
                        </span>
                      </td>
                      <td className="px-gutter-md py-gutter-md">
                        <span
                          className={`font-mono text-mono-md tabular-nums ${
                            isOverdue
                              ? 'text-light-error'
                              : isActive
                                ? 'text-light-on-surface'
                                : 'text-light-on-surface-variant'
                          }`}
                        >
                          {loan.dueDate}
                        </span>
                      </td>
                      <td className="px-gutter-md py-gutter-md">
                        <span
                          className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full whitespace-nowrap ${getStatusBadgeStyle(
                            loan.status
                          )}`}
                        >
                          {loan.status}
                        </span>
                      </td>
                      <td className="px-gutter-md py-gutter-md text-right">
                        <span
                          className={`font-mono text-mono-md tabular-nums ${
                            loan.fine > 0 && isActive
                              ? 'text-light-error'
                              : 'text-light-on-surface-variant'
                          }`}
                        >
                          ₹{isActive ? loan.fine : 0}
                        </span>
                      </td>
                      <td className="px-gutter-md py-gutter-md text-right">
                        {isActive ? (
                          <div className="inline-flex items-center justify-end gap-gutter-xs">
                            <button
                              type="button"
                              onClick={() => renewLoan(loan.id)}
                              className="px-gutter-sm py-1 rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                            >
                              {isOverdue ? 'Settle & Renew' : 'Renew'}
                            </button>
                            <button
                              type="button"
                              onClick={() => returnLoan(loan.id)}
                              className="px-gutter-sm py-1 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                            >
                              Return
                            </button>
                          </div>
                        ) : (
                          <span className="font-body text-body-sm text-light-on-surface-variant">
                            Settled
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
