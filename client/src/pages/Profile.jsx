import { useParams } from "react-router-dom";
import { useProfile } from "../hooks/useProfile";
import Spinner from "../components/ui/Spinner";
import Navbar from "../components/layout/Navbar";
import ProfileHeader from "../components/profile/ProfileHeader";
import Footer from "../components/layout/Footer";
import StatCard from "../components/profile/StatCard";
import NotFound from "../components/ui/NotFound";
import ErrorMessage from "../components/ui/ErrorMessage";
import TopRepos from "../components/profile/TopRepos";
import ExportCv from "../components/profile/ExportCv";
import { Heatmap, Languages } from "../components/charts/Charts";
import { useInsights } from "../hooks/useGithub";
import Overview, { headline } from "../components/profile/Overview";
import { refreshProfile } from "../api/client";

function Report({ data, insights }) {
  const { stats, languages, repos, weeks } = insights;
  const cv = {
    ...data,
    repos,
    stats: { total_commits: stats.total, current_streak: stats.current, longest_streak: stats.longest },
    ai: { ...data.ai, summary_text: headline(insights) },
  };
  return (
    <>
      <div className="flex justify-end"><ExportCv data={cv} languages={languages} /></div>
      <Overview insights={insights} ai={data.ai} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Contributions" value={stats.total} sub="past year" />
        <StatCard label="Active days" value={stats.activeDays} sub="past year" />
        <StatCard label="Current streak" value={`${stats.current}d`} sub={stats.lastActive ? `last active ${stats.lastActive}` : "no recent activity"} />
        <StatCard label="Longest streak" value={`${stats.longest}d`} sub="past year" />
      </div>
      <TopRepos repos={repos} />
      <Heatmap weeks={weeks} total={stats.total} />
      <Languages items={languages} />
    </>
  );
}

function Profile() {
  const { username } = useParams();

  const { data, loading, error } = useProfile(username);
  const insights = useInsights(username);

  const { data, loading, error, refreshing, reLoadProfile } =
    useProfile(username);


  if (loading) {
    return <Spinner username={username} />;
  }

  


  if (error) {
    if (error.status === 404) {
      return <NotFound username={username} />;
    }
    return <ErrorMessage error={error} username={username} />;
  }

  const refresh = () => refreshProfile(username).then(() => window.location.reload()).catch((e) => console.error(e));

  return (
    <div className="min-h-screen bg-canvas text-white">
      <Navbar

        showSync={true}
        cachedAt={data.user.cached_at}

        onRefresh={refresh}

        onRefresh={() => reLoadProfile()}
        refreshing={refreshing}

      />

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        <ProfileHeader user={data.user} />

        {insights.data ? <Report data={data} insights={insights.data} /> : (
          <p className="text-gray-400">{insights.error || "Loading GitHub activity…"}</p>
        )}

        <AiSummaryCard ai={data.ai} />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <StatCard
            label="Total Commits"
            value={data.stats.total_commits}
            sub="this year"
          />

          <StatCard
            label="Current Streak"
            value={`${data.stats.current_streak}d`}
            sub="active streak"
          />

          <StatCard
            label="Longest Streak"
            value={`${data.stats.longest_streak}d`}
            sub="all time"
          />

          <StatCard
            label="Top Language"
            value={data.languages[0]?.language || "N/A"}
            sub="by bytes"
          />
        </div>

        <TopRepos repos={data.repos} />

      </main>

      <Footer />
    </div>
  );
}

export default Profile;
