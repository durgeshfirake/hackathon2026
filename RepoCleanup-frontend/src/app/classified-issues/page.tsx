"use client";

import React from "react";
import ClassifiedIssues from "@/components/classified-issues";
import { IssuesProvider, useIssues } from "@/context/IssuesContext";

const ClassifiedIssuesPage: React.FC = () => {
  const { issues } = useIssues();

  if (issues.length === 0) {
    return <div>No issues to display</div>;
  }

  const validIssues = issues.filter((issue) => issue.issue_label !== undefined);

  return (
    <IssuesProvider>
      <main className="relative min-h-screen overflow-hidden py-14">
        {/* Light mode background */}
        {/* <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)] dark:hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
        </div> */}
        {/* Light mode background end */}

        {/* Dark mode background */}
        {/* <div className="absolute inset-0 -z-10 h-full w-full hidden dark:block [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
        </div> */}
        {/* Dark mode background end */}
        <div className="p-4">
          <h1 className="text-2xl font-bold mb-4">Classified Issues</h1>
          <ClassifiedIssues issues={validIssues as any} />
        </div>
      </main>
    </IssuesProvider>
  );
};

export default ClassifiedIssuesPage;
